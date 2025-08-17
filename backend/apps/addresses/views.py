from rest_framework import viewsets
from .models import Address
from .serializers import AddressSerializer

class AddressViewSet(viewsets.ModelViewSet):
    queryset = Address.objects.all()
    serializer_class = AddressSerializer
    search_fields = ['street_address', 'barangay', 'municipality_city', 'province']
    filterset_fields = ['province', 'municipality_city']