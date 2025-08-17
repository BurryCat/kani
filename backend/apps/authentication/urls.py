from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/farmer/', views.FarmerRegisterView.as_view(), name='farmer_register'),
    path('register/admin/', views.AdminRegisterView.as_view(), name='admin_register'),
    path('login/', views.LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', views.UserProfileView.as_view(), name='profile'),
]