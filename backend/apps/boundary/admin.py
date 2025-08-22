from django.contrib import admin
from .models import Boundary

@admin.register(Boundary)
class BoundaryAdmin(admin.ModelAdmin):
    list_display = ['boundary_id', 'farm', 'north', 'south']
    search_fields = ['north', 'south', 'east', 'west']
    list_filter = ['farm']