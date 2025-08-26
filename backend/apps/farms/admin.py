from django.contrib import admin
from .models import Farm

@admin.register(Farm)
class FarmAdmin(admin.ModelAdmin):
    list_display = ['farm_id', 'user', 'number_of_hectares', 'variety', 'date_of_sowing']
    search_fields = ['variety', 'user__full_name']
    list_filter = ['date_of_sowing', 'date_of_planting']