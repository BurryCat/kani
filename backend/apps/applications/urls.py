from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'applications', views.ApplicationViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('submit/', views.ApplicationViewSet.as_view({'post': 'submit_application'}), name='submit-application'),
]