from django.db import models

# Create your models here.
class TimeStampedModel (models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True

class Address(TimeStampedModel):
    street_sitio = models.CharField(max_length=50, null=True, blank=True)
    barangay = models.CharField(max_length=50)
    municipality_city = models.CharField(max_length=50)
    province = models.CharField(max_length=50)
    zipcode = models.CharField(max_length=50)


    def __str__(self):
        return f"{self.street_sitio or ''}, {self.barangay}, {self.municipality_city}, {self.province}, {self.zipcode}"