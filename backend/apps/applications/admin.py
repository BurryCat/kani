from django.contrib import admin
from .models import Application

@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ['application_id', 'user', 'application_type', 'application_date']
    search_fields = ['application_type', 'user__full_name', 'pc_number']
    list_filter = ['application_type', 'application_date']