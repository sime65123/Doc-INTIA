"""
Serializers translate Django models into JSON payloads for the API.
"""

from rest_framework import serializers

from .models import Branch, Client, InsurancePolicy


class BranchSerializer(serializers.ModelSerializer):
    """Minimal serializer exposing branch metadata."""

    class Meta:
        model = Branch
        fields = "__all__"


class ClientSerializer(serializers.ModelSerializer):
    """Serializer that embeds basic branch information for convenience."""

    branch_detail = BranchSerializer(source="branch", read_only=True)

    class Meta:
        model = Client
        fields = [
            "id",
            "first_name",
            "last_name",
            "gender",
            "email",
            "phone",
            "address",
            "city",
            "national_id",
            "branch",
            "branch_detail",
            "created_at",
            "updated_at",
        ]


class InsurancePolicySerializer(serializers.ModelSerializer):
    """Serializer enriching the policy information with client and branch labels."""

    client_detail = ClientSerializer(source="client", read_only=True)
    branch_detail = BranchSerializer(source="branch", read_only=True)

    class Meta:
        model = InsurancePolicy
        fields = [
            "id",
            "policy_number",
            "product_name",
            "policy_type",
            "client",
            "client_detail",
            "branch",
            "branch_detail",
            "premium_amount",
            "coverage_amount",
            "start_date",
            "end_date",
            "status",
            "notes",
            "created_at",
            "updated_at",
        ]

