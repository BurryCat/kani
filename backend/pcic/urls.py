from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.authentication.urls')),
    path('api/addresses/', include('apps.addresses.urls')),
    path('api/positions/', include('apps.positions.urls')),
    path('api/farms/', include('apps.farms.urls')),
    path('api/applications/', include('apps.applications.urls')),
    path('api/insurance', include('apps.insurance.urls')),
    path('api/boundary', include('apps.boundary.urls')),

]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)