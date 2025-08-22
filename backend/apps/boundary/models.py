from django.db import models
from apps.farms.models import Farm

class Boundary(models.Model):
    boundary_id = models.BigAutoField(primary_key=True)
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='boundaries')
    north = models.CharField(max_length=100)
    south = models.CharField(max_length=100)
    east = models.CharField(max_length=100)
    west = models.CharField(max_length=100)

    class Meta:
        db_table = 'boundary'
        verbose_name = 'Boundary'
        verbose_name_plural = 'Boundaries'

    def __str__(self):
        return f"Boundary {self.boundary_id} - {self.farm}"