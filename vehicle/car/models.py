from django.db import models

# Create your models here.



class Car(models.Model):
    Fuel=[("Petrol","Petrol"),
           ("Disel","Disel"),
           ("Electric","Electric"),
           ("Hybrid","Hybrid")]
    
    make=models.CharField(max_length=10)
    model=models.CharField(max_length=10)
    year=models.IntegerField()
    price=models.DecimalField(max_digits=10, decimal_places=2)
    fuel_type=models.CharField(choices=Fuel,default="Petrol")

    def _str_(self):
        return self.name
    class Meta:
        db_table="car_car"