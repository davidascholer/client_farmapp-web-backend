from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView

# ---- API URLS under /api/ ----
api_patterns = [
    path("auth/", include("djoser.urls")),
    path("auth/", include("djoser.urls.jwt")),
    path("core/", include("core.urls")),
    path("farmon_users/", include("farmon_users.urls")),
    path("farmon_farms/", include("farmon_farms.urls")),
    path("farmon_transactions/", include("farmon_transactions.urls")),
]

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(api_patterns)),
    # Fallback to SPA for everything else
    re_path(r"^(?P<path>.*)$", TemplateView.as_view(template_name="index.html")),
]
