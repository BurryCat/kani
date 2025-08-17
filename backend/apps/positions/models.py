from django.db import models

class Position(models.Model):
    position_name = models.CharField(max_length=100)
    department = models.CharField(max_length=100, blank=True, null=True)
    
    class Meta:
        db_table = 'position'
        verbose_name = 'Position'
        verbose_name_plural = 'Positions'
    
    def __str__(self):
        return self.position_name