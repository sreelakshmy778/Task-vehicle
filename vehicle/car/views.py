from django.shortcuts import render
from rest_framework import viewsets
from .models import Car
from rest_framework.permissions import AllowAny
from .serializers import CarSerializer
# Create your views here.
class CarViewsets(viewsets.ModelViewSet):
    queryset=Car.objects.all()
    serializer_class=CarSerializer
    permisssion_classes=[AllowAny]