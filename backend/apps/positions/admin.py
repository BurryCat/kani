from django.contrib import admin
from .models import Position

@admin.register(Position)
class PositionAdmin(admin.ModelAdmin):
    list_display = ['position_name', 'department']
    search_fields = ['position_name', 'department']
    list_filter = ['department']