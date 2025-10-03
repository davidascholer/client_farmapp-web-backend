from rest_framework import serializers
from django.contrib.auth import get_user_model
from djoser.serializers import (
    UserCreateSerializer as BaseUserCreateSerializer,
    UserSerializer as BaseUserSerializer,
)
from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer as BaseTokenObtainPairSerializer,
)
from django.contrib.auth.hashers import check_password
from rest_framework.exceptions import APIException
from rest_framework import status
import logging

from .models import UserMFAKey, CustomUser

logger = logging.getLogger(__name__)


class UserSerializer(BaseUserSerializer):
    class Meta(BaseUserSerializer.Meta):
        model = CustomUser
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "phone",
            "address",
            "birth_date",
            "profile_picture_url",
            "last_visit",
            "date_joined",
            "settings",
            "notifications",
            "saved_items",
            "domain",  # kept for your app logic; not used for auth/uniqueness
        ]
        read_only_fields = ["id", "email", "last_visit", "date_joined"]


class UserCreateSerializer(BaseUserCreateSerializer):
    """
    Signup: email-only uniqueness & login. Domain is kept as a data field but
    not considered for auth. We also auto-activate users and DO NOT send email.
    """
    password2 = serializers.CharField(style={"input_type": "password"}, write_only=True)

    class Meta(BaseUserCreateSerializer.Meta):
        model = CustomUser
        fields = ["email", "domain", "password", "password2"]
        extra_kwargs = {"password": {"write_only": True}}

    def validate(self, attrs):
        logger.warning(">>> USING core.serializers.UserCreateSerializer.validate (email unique; domain kept; no activation email)")
        # normalize
        email = attrs.get("email")
        if email:
            attrs["email"] = email.strip().lower()

        domain = attrs.get("domain")
        if domain is not None:
            attrs["domain"] = str(domain).strip()

        # retype check
        password = attrs.get("password")
        password2 = attrs.pop("password2")
        if password != password2:
            raise serializers.ValidationError({"error": "Passwords do not match."})

        return super().validate(attrs)

    def perform_create(self, validated_data):
        """
        Djoser calls this under the hood. We override to:
          - create the user
          - force is_active=True
          - (no activation email — we'll also disable it in settings)
        """
        user = CustomUser.objects.create_user(**validated_data)
        if not user.is_active:
            user.is_active = True
            user.save(update_fields=["is_active"])
        return user


class UserUpdateSerializer(BaseUserSerializer):
    class Meta:
        model = get_user_model()
        fields = [
            "first_name",
            "last_name",
            "phone",
            "address",
            "birth_date",
            "profile_picture_url",
            "settings",
        ]


class ValidationError403(APIException):
    status_code = status.HTTP_403_FORBIDDEN


class TokenObtainPairSerializer(BaseTokenObtainPairSerializer):
    """
    Login: EMAIL + password only.
    Domain is not considered for authentication/uniqueness.
    """
    email = serializers.EmailField(max_length=254)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Ensure no 'username' in payload
        self.fields.pop("username", None)

    class Meta:
        fields = ("email", "password")

    def validate(self, attrs):
        # normalize email
        email = attrs.get("email")
        if email:
            attrs["email"] = email.strip().lower()

        # Optional: clearer errors before SimpleJWT authenticate()
        User = get_user_model()
        try:
            user = User.objects.get(email=attrs["email"])
        except User.DoesNotExist:
            raise serializers.ValidationError({"error": "User does not exist."})

        if not user.is_active:
            raise ValidationError403({"error": "User is not active."})

        return super().validate(attrs)


class UserActivateSerializer(serializers.ModelSerializer):
    # Kept for compatibility; domain included if your flow expects it.
    class Meta:
        model = get_user_model()
        fields = ["email", "password", "domain"]


class UserActivateWhitelistSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = ["email", "domain"]


class UserDeactivateSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = ["password"]


class MFACreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserMFAKey
        fields = ("key", "code", "email", "created_at")
        read_only_fields = ["key", "code", "created_at"]


class MFASerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=254)
    domain = serializers.CharField(max_length=30, required=False)

    class Meta:
        fields = ("email", "domain")


class EmailSerializer(serializers.Serializer):
    msg = serializers.CharField(max_length=2000)

    class Meta:
        fields = ("msg",)


class MFAActivateSerializer(serializers.Serializer):
    token = serializers.CharField(max_length=30)

    class Meta:
        fields = ("token",)


class MFAResetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=254)
    domain = serializers.CharField(max_length=30, required=False)
    code = serializers.CharField(min_length=6, max_length=6)
    password = serializers.CharField(style={"input_type": "password"}, write_only=True)

    class Meta:
        fields = ("email", "domain", "code", "password")
