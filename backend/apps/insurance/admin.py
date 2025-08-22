from django.contrib import admin
from .models import Insurance

@admin.register(Insurance)
class InsuranceAdmin(admin.ModelAdmin):
    list_display = ['id', 'application', 'logbook_number', 'status', 'date_processed']
    search_fields = ['logbook_number', 'status', 'remarks']
    list_filter = ['status', 'date_processed']