# These views are in addition to the built in Djoser views.
import json
import os
import sys
from django.utils import timezone
from datetime import timedelta
from django.conf import settings
from django.core.mail import send_mail

from rest_framework.routers import Response
from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.permissions import IsAdminUser, IsAuthenticated, AllowAny
from rest_framework import status
from rest_framework.serializers import ValidationError

from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import check_password

from .models import CustomUser, UserMFAKey
from .utils import send_email, create_mfa
from .serializers import (
    EmailSerializer,
    UserActivateWhitelistSerializer,
    UserUpdateSerializer,
    MFASerializer,
    MFAActivateSerializer,
    MFAResetPasswordSerializer,
    UserSerializer,
    UserDeactivateSerializer,
)


class ProfileViewSet(ModelViewSet):
    serializer_class = UserSerializer
    http_method_names = ["get", "post", "patch"]
    permission_classes = [IsAdminUser]
    queryset = CustomUser.objects.all()

    @action(detail=False, methods=["post"], permission_classes=[AllowAny], serializer_class=MFAActivateSerializer)
    def activate_user(self, request):
        if "token" not in request.data:
            raise ValidationError("Invalid request signature.")

        key = request.data.get("token")
        try:
            mfa = UserMFAKey.objects.get(key=key)
        except UserMFAKey.DoesNotExist:
            raise ValidationError("Token does not exist.")

        if mfa.created_at < timezone.now() - timedelta(minutes=15):
            raise ValidationError("Token is expired.")

        try:
            user = CustomUser.objects.get(email=mfa.email)
        except CustomUser.DoesNotExist:
            raise ValidationError("User does not exist.")

        user.is_active = True
        user.save()
        return Response({"message": "User is now active."}, status=status.HTTP_200_OK)

    @action(methods=["post"], detail=False, permission_classes=[AllowAny], serializer_class=UserActivateWhitelistSerializer)
    def activate_user_whitelist(self, request):
        email = request.data.get("email")
        domain = request.data.get("domain")

        activation_whitelist = os.environ.get("ACTIVATION_WHITELIST", "")
        if domain not in activation_whitelist:
            return Response({"message": "Source domain not accepted."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = CustomUser.objects.get(email=email, domain=domain)
        except CustomUser.DoesNotExist:
            return Response({"message": "User does not exist."}, status=status.HTTP_404_NOT_FOUND)

        user.is_active = True
        user.save()
        return Response({"message": "User has been activated."}, status=status.HTTP_200_OK)

    @action(methods=["post"], detail=False, permission_classes=[IsAuthenticated], serializer_class=UserDeactivateSerializer)
    def deactivate_user(self, request):
        user = request.user
        if not check_password(request.data.get("password"), user.password):
            return Response({"message": "Password is incorrect"}, status=status.HTTP_400_BAD_REQUEST)
        user.is_active = False
        user.save()
        return Response({"message": "User has been deactivated."}, status=status.HTTP_200_OK)

    @action(detail=False, methods=["post"], permission_classes=[AllowAny], serializer_class=MFAResetPasswordSerializer)
    def reset_password(self, request):
        required = {"code", "email", "domain", "password"}
        if set(request.data.keys()) != required:
            raise ValidationError("Invalid request signature.")

        email = request.data.get("email")
        code = request.data.get("code")
        password = request.data.get("password")

        try:
            mfa = UserMFAKey.objects.get(email=email, code=code)
        except UserMFAKey.DoesNotExist:
            raise ValidationError("Invalid reset request.")

        if mfa.created_at < timezone.now() - timedelta(minutes=15):
            raise ValidationError("Key is expired.")

        try:
            user = CustomUser.objects.get(email=email)
        except CustomUser.DoesNotExist:
            raise ValidationError("User does not exist.")

        user.set_password(password)
        user.save()
        return Response({"message": "Password reset successfully."}, status=status.HTTP_200_OK)


class MFAViewSet(ModelViewSet):
    serializer_class = MFASerializer
    http_method_names = ["post"]
    permission_classes = [IsAdminUser]
    queryset = UserMFAKey.objects.all()

    def get_serializer_context(self):
        return {"request": self.request}

    @action(detail=False, methods=["post"], permission_classes=[AllowAny])
    def send_mfa_code(self, request, *args, **kwargs):
        email = request.data.get("email")
        domain = request.data.get("domain")

        mfa_response = create_mfa(self, email)
        code = mfa_response["data"].get("code")
        host_with_protocol = request.build_absolute_uri("/")

        send_email(email, domain, host_with_protocol, "Your Single Use Code:", f"{code}", "", "")
        return Response({"message": "Email sent."}, status=status.HTTP_200_OK)

    @action(detail=False, methods=["post"], permission_classes=[AllowAny])
    def send_mfa_token(self, request):
        email = request.data.get("email")
        domain = request.data.get("domain")

        mfa_response = create_mfa(self, email)
        key = mfa_response["data"].get("key")
        host_with_protocol = request.build_absolute_uri("/")
        front_end_url = settings.CLIENT_VERIFY_URL

        send_email(email, domain, host_with_protocol, "Email Confirmation", "", f"{front_end_url}/{key}/", "Click Here To Confirm Your Email")
        return Response({"message": "Email sent."}, status=status.HTTP_200_OK)


class EmailViewSet(ModelViewSet):
    serializer_class = EmailSerializer
    http_method_names = ["post"]
    permission_classes = [IsAdminUser]

    def get_serializer_context(self):
        return {"request": self.request}

    @action(detail=False, methods=["post"], permission_classes=[AllowAny])
    def email_me(self, request):
        serializer = EmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        msg = request.data.get("msg")

        try:
            send_mail(
                "Message From FarmUp",
                msg,
                "mailer_daemon@farmupfresh.com",
                ["support@farmupfresh.com"],
                fail_silently=False,
            )
            return Response({"message": "Email sent."}, status=status.HTTP_200_OK)
        except Exception as e:
            print(f"Failed to send email: {e}")
            raise ValidationError({"error": "Could not send email"})
