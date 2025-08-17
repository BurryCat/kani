from django.contrib.auth.models import BaseUserManager
from django.core.exceptions import ValidationError

class UserManager(BaseUserManager):
    def create_user(self, firstName, lastName, cellphoneNumber, is_farmer=True, **extra_fields):
        """Create and return a regular user"""
        if not firstName:
            raise ValueError('First name is required')
        if not lastName:
            raise ValueError('Last name is required')
        if not cellphoneNumber:
            raise ValueError('Cellphone number is required')
        
        # Set defaults
        extra_fields.setdefault('is_active', True)
        extra_fields.setdefault('is_farmer', is_farmer)
        
        if is_farmer:
            # For farmers, validate required fields
            if not extra_fields.get('rsbsa_id'):
                raise ValueError('RSBSA ID is required for farmers')
            if not extra_fields.get('date_of_birth'):
                raise ValueError('Date of birth is required for farmers')
            if not extra_fields.get('civilStatus'):
                raise ValueError('Civil status is required for farmers')
            
            # Set username as rsbsa_id for farmers
            extra_fields['username'] = extra_fields.get('rsbsa_id')
        else:
            # For non-farmers (admins), create username from name
            if not extra_fields.get('username'):
                base_username = f"{firstName.lower()}.{lastName.lower()}"
                extra_fields['username'] = base_username
        
        user = self.model(
            firstName=firstName,
            lastName=lastName,
            cellphoneNumber=cellphoneNumber,
            **extra_fields
        )
        
        # Set password if provided
        if 'password' in extra_fields:
            user.set_password(extra_fields['password'])
        
        user.save(using=self._db)
        return user
    
    def create_farmer(self, firstName, lastName, cellphoneNumber, rsbsa_id, 
                     date_of_birth, civilStatus, address, **extra_fields):
        """Create and return a farmer user"""
        extra_fields.setdefault('is_farmer', True)
        extra_fields.setdefault('is_admin', False)
        
        return self.create_user(
            firstName=firstName,
            lastName=lastName,
            cellphoneNumber=cellphoneNumber,
            rsbsa_id=rsbsa_id,
            date_of_birth=date_of_birth,
            civilStatus=civilStatus,
            address=address,
            **extra_fields
        )
    
    def create_admin(self, firstName, lastName, cellphoneNumber, username=None, **extra_fields):
        """Create and return an admin user"""
        extra_fields.setdefault('is_farmer', False)
        extra_fields.setdefault('is_admin', True)
        extra_fields.setdefault('is_staff', True)
        
        if username:
            extra_fields['username'] = username
        
        return self.create_user(
            firstName=firstName,
            lastName=lastName,
            cellphoneNumber=cellphoneNumber,
            is_farmer=False,
            **extra_fields
        )
    
    def create_superuser(self, firstName, lastName, cellphoneNumber, password=None, **extra_fields):
        """Create and return a superuser"""
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_admin', True)
        extra_fields.setdefault('is_farmer', False)
        
        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True.')
        
        # Generate username if not provided
        if not extra_fields.get('username'):
            extra_fields['username'] = f"admin.{firstName.lower()}.{lastName.lower()}"
        
        user = self.create_user(
            firstName=firstName,
            lastName=lastName,
            cellphoneNumber=cellphoneNumber,
            is_farmer=False,
            password=password,
            **extra_fields
        )
        
        return user