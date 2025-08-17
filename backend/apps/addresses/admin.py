from django.contrib import admin
from .models import Address

@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ['street_address', 'barangay', 'municipality_city', 'province']
    search_fields = ['street_address', 'barangay', 'municipality_city', 'province']
    list_filter = ['province', 'municipality_city']