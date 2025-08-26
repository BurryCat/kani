from django.db import models
from apps.applications.models import Application

class Insurance(models.Model):
    id = models.BigAutoField(primary_key=True)
    application = models.OneToOneField(Application, on_delete=models.CASCADE, related_name='insurance_policy')
    logbook_number = models.CharField(max_length=20, unique=True)
    status = models.CharField(max_length=50, default='Pending')
    remarks = models.TextField(blank=True, null=True)
    date_processed = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'insurance'
        verbose_name = 'Insurance'
        verbose_name_plural = 'Insurances'

    def __str__(self):
        return f"Insurance {self.id} - {self.application.application_type}"