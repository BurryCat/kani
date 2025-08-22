from django.db import models
from apps.authentication.models import User
from apps.addresses.models import Address

class Farm(models.Model):
    farm_id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    address = models.ForeignKey(Address, on_delete=models.SET_NULL, null=True, blank=True)
    number_of_hectares = models.IntegerField()
    variety = models.CharField(max_length=100)
    planting_method = models.CharField(max_length=50)
    date_of_sowing = models.DateField()
    date_of_planting = models.DateField()
    date_of_harvest = models.DateField(null=True, blank=True)

    class Meta:
        db_table = 'farm'
        verbose_name = 'Farm'
        verbose_name_plural = 'Farms'

    def __str__(self):
        return f"Farm {self.farm_id} - {self.user.full_name}"