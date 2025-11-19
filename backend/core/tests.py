"""API level tests covering the core business flows."""

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Branch, Client, InsurancePolicy


class ClientApiTests(APITestCase):
    """Ensure that we can create a client and associate policies."""

    def setUp(self):
        self.branch, _ = Branch.objects.get_or_create(code="DLA", defaults={"name": "INTIA Douala", "city": "Douala"})

    def test_create_client_via_api(self):
        payload = {
            "first_name": "Nadine",
            "last_name": "Mboa",
            "gender": "F",
            "email": "nadine@example.com",
            "phone": "+237677000111",
            "address": "Bonapriso",
            "city": "Douala",
            "national_id": "CM1234567",
            "branch": self.branch.id,
        }

        response = self.client.post(reverse("client-list"), data=payload, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Client.objects.count(), 1)
        self.assertEqual(Client.objects.first().branch, self.branch)

    def test_create_policy_for_client(self):
        client = Client.objects.create(
            first_name="Joel",
            last_name="Simo",
            gender="M",
            email="joel@example.com",
            phone="+237699888777",
            address="Bastos",
            city="Yaoundé",
            national_id="CM7654321",
            branch=self.branch,
        )

        payload = {
            "policy_number": "POL-0001",
            "product_name": "Couverture Auto Premium",
            "policy_type": "AUTO",
            "client": client.id,
            "branch": self.branch.id,
            "premium_amount": "150000.00",
            "coverage_amount": "5000000.00",
            "start_date": "2025-01-01",
            "end_date": "2025-12-31",
            "status": "ACTIVE",
            "notes": "Livraison prioritaire",
        }

        response = self.client.post(reverse("insurancepolicy-list"), data=payload, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(InsurancePolicy.objects.count(), 1)
        self.assertEqual(InsurancePolicy.objects.first().client, client)
