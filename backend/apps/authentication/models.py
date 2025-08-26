from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from django.core.exceptions import ValidationError
from .managers import UserManager
from datetime import date

class User(AbstractBaseUser, PermissionsMixin):
    # Primary key
    userId = models.BigAutoField(primary_key=True)
    
    # Basic info (required for all users)
    firstName = models.CharField(max_length=100)
    middleName = models.CharField(max_length=100, blank=True, null=True)
    lastName = models.CharField(max_length=100)
    cellphoneNumber = models.CharField(max_length=20)
    gender = models.CharField(max_length=10, choices=[
        ('Male', 'Male'),
        ('Female', 'Female'),
    ])
    
    # Admin/Farmer distinguisher
    is_farmer = models.BooleanField(default=True)
    is_admin = models.BooleanField(default=False)
    
    # Required for Django admin functionality
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    date_joined = models.DateTimeField(auto_now_add=True)
    
    # Conditional fields - only for farmers
    date_of_birth = models.DateField(blank=True, null=True)
    age = models.IntegerField(blank=True, null=True)
    pwd = models.BooleanField(default=False)  # Person with Disability
    civilStatus = models.CharField(max_length=20, choices=[
        ('Single', 'Single'),
        ('Married', 'Married'),
        ('Divorced', 'Divorced'),
        ('Widowed', 'Widowed'),
    ], blank=True, null=True)
    spouseName = models.CharField(max_length=200, blank=True, null=True)
    rsbsa_id = models.CharField(max_length=100, unique=True, blank=True, null=True)
    
    # Username for login - conditional based on user type
    username = models.CharField(max_length=150, unique=True, blank=True, null=True)
    
    # Foreign keys (conditional for farmers)
    address = models.ForeignKey(
        'addresses.Address', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True
    )
    position = models.ForeignKey(
        'positions.Position', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True
    )
    
    objects = UserManager()
    
    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['firstName', 'lastName', 'cellphoneNumber']
    
    class Meta:
        db_table = 'user'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
    
    def clean(self):
        """Validate conditional requirements based on user type"""
        super().clean()
        
        if self.is_farmer and self.pk:
            # Farmers must have these fields
            required_farmer_fields = {
                'date_of_birth': 'Date of birth is required for farmers',
                'age': 'Age is required for farmers',
                'civilStatus': 'Civil status is required for farmers',
                'rsbsa_id': 'RSBSA ID is required for farmers',
                'address': 'Address is required for farmers'
            }
            
            for field_name, error_message in required_farmer_fields.items():
                if not getattr(self, field_name):
                    raise ValidationError({field_name: error_message})
            
            # For farmers, username should be rsbsa_id
            if self.rsbsa_id:
                self.username = self.rsbsa_id
        
        elif self.is_admin:
            # For admins, create username from name if not provided
            if not self.username:
                base_username = f"{self.firstName.lower()}.{self.lastName.lower()}"
                self.username = base_username
    
    def save(self, *args, **kwargs):
        self.clean()
        super().save(*args, **kwargs)
    
    def __str__(self):
        if self.is_farmer and self.rsbsa_id:
            return f"{self.full_name} (RSBSA: {self.rsbsa_id})"
        return f"{self.full_name} ({self.get_user_type_display()})"
    
    @property
    def full_name(self):
        middle = f" {self.middleName}" if self.middleName else ""
        return f"{self.firstName}{middle} {self.lastName}"
    
    def get_user_type_display(self):
        if self.is_admin:
            return "Admin"
        elif self.is_farmer:
            return "Farmer"
        return "User"
    
    @property
    def display_username(self):
        """Return appropriate username for display"""
        if self.is_farmer:
            return self.rsbsa_id
        return self.username
    