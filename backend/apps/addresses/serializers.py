from rest_framework import serializers
from .models import Address

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = '__all__'
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        # Add full address for display
        data['full_address'] = str(instance)
        return data