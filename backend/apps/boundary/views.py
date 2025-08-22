from rest_framework import viewsets
from .models import Boundary
from .serializers import BoundarySerializer

class BoundaryViewSet(viewsets.ModelViewSet):
    queryset = Boundary.objects.all()
    serializer_class = BoundarySerializer
    filterset_fields = ['farm__user__full_name']