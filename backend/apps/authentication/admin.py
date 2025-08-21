from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['display_username', 'full_name', 'get_user_type_display', 'is_active']
    list_filter = ['is_farmer', 'is_admin', 'gender', 'civilStatus', 'is_active']
    search_fields = ['firstName', 'lastName', 'rsbsa_id', 'username', 'cellphoneNumber']
    
    readonly_fields = ['date_joined', 'last_login']
    def get_fieldsets(self, request, obj=None):
        if not obj:
            # Creating new user
            return self.add_fieldsets
        
        if obj.is_farmer:
            # Farmer user fieldsets
            return (
                (None, {'fields': ( 'rsbsa_id', 'password')}),
                ('Personal info', {
                    'fields': ('firstName', 'middleName', 'lastName', 'cellphoneNumber',
                              'gender', 'date_of_birth', 'age', 'pwd')
                }),
                ('Family & Status', {
                    'fields': ('civilStatus', 'spouseName')
                }),
                ('Location & Position', {
                    'fields': ('address', 'position')
                }),
                ('User Type', {
                    'fields': ('is_farmer', 'is_admin')
                }),
                ('Permissions', {
                    'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
                }),
                ('Important dates', {'fields': ('last_login', 'date_joined')}),
            )
        else:
            # Admin user fieldsets
            return (
                (None, {'fields': ('username', 'password')}),
                ('Personal info', {
                    'fields': ('firstName', 'middleName', 'lastName', 'cellphoneNumber', 'gender')
                }),
                ('Position', {
                    'fields': ('position',)
                }),
                ('User Type', {
                    'fields': ('is_farmer', 'is_admin')
                }),
                ('Permissions', {
                    'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
                }),
                ('Important dates', {'fields': ('last_login', 'date_joined')}),
            )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('firstName', 'lastName','cellphoneNumber', 'is_farmer', 'password1', 'password2'),
        }),
    )
    
    ordering = ['firstName', 'lastName']
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('address', 'position')