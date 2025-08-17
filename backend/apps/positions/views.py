from rest_framework import viewsets
from .models import Position
from .serializers import PositionSerializer

class PositionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Position.objects.all()
    serializer_class = PositionSerializer
    search_fields = ['position_name', 'department']