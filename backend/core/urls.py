"""URL routing for the core API."""

from django.urls import include, path
from rest_framework import routers

from .views import BranchViewSet, ClientViewSet, InsurancePolicyViewSet

router = routers.DefaultRouter()
router.register(r"branches", BranchViewSet)
router.register(r"clients", ClientViewSet)
router.register(r"policies", InsurancePolicyViewSet)

urlpatterns = [
    path("", include(router.urls)),
]

