from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models
from django.contrib.postgres.fields import ArrayField
from django.utils.crypto import get_random_string


def generate_key():
    return get_random_string(30).lower()


def generate_code():
    return get_random_string(6).upper()


class CustomUserManager(BaseUserManager):
    use_in_migrations = True

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("The email must be set")

        # Normalize inputs
        email = self.normalize_email(email).lower()
        domain = extra_fields.get("domain")
        if domain is not None:
            extra_fields["domain"] = str(domain).strip()

        # Force active for testing (so no email activation needed)
        extra_fields.setdefault("is_active", True)

        user = self.model(email=email, **extra_fields)
        if password:
            user.set_password(password)
        else:
            user.set_unusable_password()
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        # Admin flags
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(email, password, **extra_fields)


class CustomUser(AbstractUser):
    # Email-only login; drop inherited username field.
    username = None

    # Email is globally unique (login identifier).
    email = models.EmailField("email address", unique=True, db_index=True)

    # Keep domain as a stored attribute (not part of auth/uniqueness).
    domain = models.CharField(max_length=30, null=True, blank=True)

    # We leave default as-is in the schema; manager/serializer sets it True at create time.
    is_active = models.BooleanField(default=False)

    last_visit = models.DateTimeField(null=True, blank=True)

    # Profile fields
    first_name = models.CharField(max_length=30, null=True, blank=True)
    last_name  = models.CharField(max_length=30, null=True, blank=True)
    phone      = models.CharField(max_length=30, null=True, blank=True)
    address    = models.CharField(max_length=100, null=True, blank=True)
    birth_date = models.DateField(null=True, blank=True)
    profile_picture_url = models.URLField(max_length=200, null=True, blank=True)
    settings = models.TextField(default="{}")
    notifications = models.TextField(default="[]")
    saved_items = ArrayField(models.CharField(max_length=50), default=list)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []  # domain is stored but not required

    objects = CustomUserManager()

    def save(self, *args, **kwargs):
        if self.email:
            self.email = self.email.strip().lower()
        if self.domain is not None:
            self.domain = str(self.domain).strip()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.email}" if not self.domain else f"{self.email} ({self.domain})"


class UserMFAKey(models.Model):
    key = models.CharField(max_length=30, default=generate_key, editable=False, unique=True)
    code = models.CharField(max_length=6, default=generate_code, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)
    email = models.EmailField(unique=True)
