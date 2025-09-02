from django.urls import path,include
from .views import CarViewsets
from rest_framework.routers import DefaultRouter
router=DefaultRouter()
router.register("carapi",CarViewsets,basename="carapi")
urlpatterns = [
    
    path("",include(router.urls))
]
