from rest_framework import serializers
from .models import Boundary

class BoundarySerializer(serializers.ModelSerializer):
    class Meta:
        model = Boundary
        fields = '__all__'