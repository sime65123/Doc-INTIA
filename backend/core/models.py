"""
Domain models for the INTIA insurance platform.

Each model includes descriptive fields and verbose names so that the
Django admin as well as the REST API stay self‑documented.
"""

from django.db import models


class TimeStampedModel(models.Model):
    """Abstract model that centralises audit fields."""

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Branch(TimeStampedModel):
    """Represents one of the INTIA locations (HQ or a subsidiary)."""

    code = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=150)
    city = models.CharField(max_length=120)
    address = models.CharField(max_length=255, blank=True)
    phone = models.CharField(max_length=30, blank=True)
    contact_email = models.EmailField(blank=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Branch"
        verbose_name_plural = "Branches"

    def __str__(self) -> str:
        return f"{self.name} ({self.city})"


class Client(TimeStampedModel):
    """Stores the essential information about a customer."""

    GENDER_CHOICES = [
        ("M", "Masculin"),
        ("F", "Féminin"),
        ("N", "Non spécifié"),
    ]

    first_name = models.CharField(max_length=120)
    last_name = models.CharField(max_length=120)
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES, default="N")
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=30)
    address = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=120, blank=True)
    national_id = models.CharField(max_length=60, unique=True)
    branch = models.ForeignKey(
        Branch, on_delete=models.PROTECT, related_name="clients", help_text="Point de service responsable"
    )

    class Meta:
        ordering = ["last_name", "first_name"]
        verbose_name = "Client"
        verbose_name_plural = "Clients"

    def __str__(self) -> str:
        return f"{self.last_name.upper()} {self.first_name}"


class InsurancePolicy(TimeStampedModel):
    """Captures the lifecycle of an insurance product contracted by a client."""

    POLICY_TYPE_CHOICES = [
        ("AUTO", "Auto"),
        ("SANTE", "Santé"),
        ("HABITATION", "Habitation"),
        ("VOYAGE", "Voyage"),
        ("VIE", "Vie"),
        ("AUTRE", "Autre"),
    ]

    STATUS_CHOICES = [
        ("DRAFT", "Brouillon"),
        ("ACTIVE", "Active"),
        ("SUSPENDED", "Suspendue"),
        ("CANCELLED", "Résiliée"),
        ("EXPIRED", "Expirée"),
    ]

    policy_number = models.CharField(max_length=30, unique=True)
    product_name = models.CharField(max_length=150)
    policy_type = models.CharField(max_length=20, choices=POLICY_TYPE_CHOICES)
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="policies")
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT, related_name="policies")
    premium_amount = models.DecimalField(max_digits=12, decimal_places=2)
    coverage_amount = models.DecimalField(max_digits=12, decimal_places=2)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="DRAFT")
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Police d'assurance"
        verbose_name_plural = "Polices d'assurance"

    def __str__(self) -> str:
        return f"{self.policy_number} - {self.product_name}"
