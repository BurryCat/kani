from django.db import models
from apps.authentication.models import User

class Application(models.Model):
    application_id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    application_type = models.CharField(max_length=50)
    crop_type = models.CharField(max_length=100)
    financing_type = models.CharField(max_length=50)
    application_date = models.DateTimeField(auto_now_add=True)
    date_forwarded = models.DateTimeField(null=True, blank=True)
    pc_number = models.CharField(max_length=20, unique=True)

    class Meta:
        db_table = 'application'
        verbose_name = 'Application'
        verbose_name_plural = 'Applications'

    def __str__(self):
        return f"{self.application_type} - {self.user.full_name}"