from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import User
from .serializers import (
    FarmerRegistrationSerializer, 
    AdminRegistrationSerializer, 
    UserSerializer,
    LoginSerializer
)

class FarmerRegisterView(generics.CreateAPIView):
    """Register a new farmer"""
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = FarmerRegistrationSerializer

class AdminRegisterView(generics.CreateAPIView):
    """Register a new admin"""
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = AdminRegistrationSerializer

class LoginView(generics.GenericAPIView):
    """Login for both farmers and admins"""
    permission_classes = [AllowAny]
    serializer_class = LoginSerializer
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = serializer.validated_data['user']
        
        # Generate tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': UserSerializer(user).data
        })

class UserProfileView(generics.RetrieveUpdateAPIView):
    """Get and update user profile"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    
    def get_object(self):
        return self.request.user