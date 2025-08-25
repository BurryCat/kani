from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User

class FarmerRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'firstName', 'middleName', 'lastName', 'cellphoneNumber', 'gender',
            'date_of_birth', 'age', 'pwd', 'civilStatus', 'spouseName', 
            'rsbsa_id', 'address', 'position', 'password', 'password_confirm'
        ]
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        
        # Create farmer user
        validated_data['is_farmer'] = True
        validated_data['is_admin'] = False
        
        user = User.objects.create_user(password=password, **validated_data)
        return user

class AdminRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    username = serializers.CharField(required=False)
    
    class Meta:
        model = User
        fields = [
            'firstName', 'middleName', 'lastName', 'cellphoneNumber', 
            'gender', 'username', 'position', 'password', 'password_confirm'
        ]
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        
        # Create admin user
        user = User.objects.create_admin(password=password, **validated_data)
        return user

class UserSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    user_type = serializers.CharField(source='get_user_type_display', read_only=True)
    display_username = serializers.ReadOnlyField()
    
    class Meta:
        model = User
        fields = [
            'userId', 'firstName', 'middleName', 'lastName', 'full_name',
            'cellphoneNumber', 'gender', 'date_of_birth', 'age', 'pwd',
            'civilStatus', 'spouseName', 'rsbsa_id', 'username', 'display_username',
            'is_farmer', 'is_admin', 'user_type', 'address', 'position'
        ]
        read_only_fields = ['userId', 'username']

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()
    
    def validate(self, attrs):
        username = attrs.get('username')
        password = attrs.get('password')
        
        if username and password:
            user = authenticate(username=username, password=password)
            if not user:
                raise serializers.ValidationError('Invalid username or password')
            if not user.is_active:
                raise serializers.ValidationError('User account is disabled')
            attrs['user'] = user
        else:
            raise serializers.ValidationError('Both username and password are required')
        
        return attrs