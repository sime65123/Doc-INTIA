"""Admin registrations for INTIA models."""

from django.contrib import admin

from .models import Branch, Client, InsurancePolicy


@admin.register(Branch)
class BranchAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "city", "phone", "contact_email")
    search_fields = ("name", "city", "code")
    readonly_fields = ("created_at", "updated_at")


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ("last_name", "first_name", "email", "phone", "branch")
    list_filter = ("branch", "gender")
    search_fields = ("last_name", "first_name", "email", "national_id")
    readonly_fields = ("created_at", "updated_at")


@admin.register(InsurancePolicy)
class InsurancePolicyAdmin(admin.ModelAdmin):
    list_display = ("policy_number", "product_name", "client", "branch", "status", "start_date", "end_date")
    list_filter = ("status", "policy_type", "branch")
    search_fields = ("policy_number", "product_name", "client__last_name")
    readonly_fields = ("created_at", "updated_at")
