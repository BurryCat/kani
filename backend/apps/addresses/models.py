from django.db import models

class Address(models.Model):
    street_address = models.CharField(max_length=255)
    barangay = models.CharField(max_length=100)
    municipality_city = models.CharField(max_length=100)
    province = models.CharField(max_length=100)
    zipcode = models.CharField(max_length=10, blank=True, null=True)
    
    class Meta:
        db_table = 'address'
        verbose_name = 'Address'
        verbose_name_plural = 'Addresses'
    
    def __str__(self):
        return f"{self.street_address}, {self.barangay}, {self.municipality_city}"