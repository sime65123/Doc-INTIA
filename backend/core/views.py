"""
REST API views for the INTIA platform.
"""

from datetime import date

from django.db.models import Count, Sum
from rest_framework import filters, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Branch, Client, InsurancePolicy
from .serializers import BranchSerializer, ClientSerializer, InsurancePolicySerializer


class BranchViewSet(viewsets.ModelViewSet):
    """CRUD endpoints for branches."""

    queryset = Branch.objects.all()
    serializer_class = BranchSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["name", "city", "code"]
    ordering_fields = ["name", "city", "created_at"]


class ClientViewSet(viewsets.ModelViewSet):
    """CRUD endpoints for clients."""

    queryset = Client.objects.select_related("branch").all()
    serializer_class = ClientSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["first_name", "last_name", "email", "phone", "national_id"]
    ordering_fields = ["last_name", "created_at"]


class InsurancePolicyViewSet(viewsets.ModelViewSet):
    """CRUD endpoints for insurance policies."""

    queryset = InsurancePolicy.objects.select_related("client", "branch").all()
    serializer_class = InsurancePolicySerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["policy_number", "product_name", "client__last_name", "client__first_name"]
    ordering_fields = ["start_date", "end_date", "premium_amount", "created_at"]

    @action(detail=False, methods=["get"])
    def dashboard(self, request):
        """Return high level KPIs for the UI dashboard."""

        today = date.today()
        total_premium = self.queryset.aggregate(total=Sum("premium_amount"))["total"] or 0
        active_policies = self.queryset.filter(status="ACTIVE").count()
        expiring_soon = self.queryset.filter(end_date__lte=today.replace(year=today.year + 1)).count()
        branch_split = Branch.objects.annotate(policy_count=Count("policies")).values("name", "policy_count")

        return Response(
            {
                "clients": Client.objects.count(),
                "policies": self.queryset.count(),
                "active_policies": active_policies,
                "total_premium": total_premium,
                "expiring_soon": expiring_soon,
                "branch_split": list(branch_split),
            },
            status=status.HTTP_200_OK,
        )
