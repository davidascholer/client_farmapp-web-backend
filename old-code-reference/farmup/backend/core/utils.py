import string

from django.template.loader import render_to_string
from django.core.mail import EmailMultiAlternatives
from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework.serializers import ValidationError

from .models import UserMFAKey
from .serializers import MFACreateSerializer


def send_email(email_address, domain_name, host_with_protocol, subject, header, url, url_text):
    domain_name_filtered = domain_name
    if domain_name_filtered.endswith(".com"):
        domain_name_filtered = domain_name_filtered[:-4]

    domain_name_filtered = string.capwords(domain_name_filtered)

    html_message = render_to_string(
        "emails/base.html",
        {
            "subject": subject,
            "header": header,
            "url": url,
            "url_text": url_text,
            "site_name": domain_name_filtered,
            "path": host_with_protocol,
        },
    )
    plain_message = render_to_string(
        "emails/base.txt",
        {
            "subject": subject,
            "header": header,
            "url": url,
            "url_text": url_text,
            "site_name": domain_name_filtered,
            "path": host_with_protocol,
        },
    )

    message = EmailMultiAlternatives(
        domain_name_filtered + " Authorization",
        plain_message,
        "no-reply@" + settings.SITE_NAME + ".com",
        [email_address],
    )

    try:
        message.attach_alternative(html_message, "text/html")
        message.send()
    except Exception as e:
        print(f"Failed to send email: {e}")
        raise ValidationError({"error": "Could not send email"})


def create_mfa(self, email):
    """Create MFA entry keyed by email (not username)."""

    user_model = get_user_model()
    try:
        user_model.objects.get(email=email)
    except user_model.DoesNotExist:
        raise ValidationError("User does not exist.")

    # Delete any existing MFA keys for this email
    mfa_model = UserMFAKey
    existing = mfa_model.objects.filter(email=email)
    if existing.exists():
        existing.delete()

    # Save the new MFA key
    serializer = MFACreateSerializer(data={"email": email})
    if not serializer.is_valid():
        raise ValidationError(serializer.errors)
    self.perform_create(serializer)
    headers = self.get_success_headers(serializer.data)

    return {"data": serializer.data, "headers": headers}
