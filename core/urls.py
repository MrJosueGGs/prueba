# backend/core/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    # 1. Panel Administrativo (Django Admin)
    path('admin/', admin.site.urls),

    # 2. Rutas de Autenticación (Login, Registro, etc.)
    # Djoser se encarga de todo esto mágicamente
    path('auth/', include('djoser.urls')),
    path('auth/', include('djoser.urls.jwt')), # JWT = JSON Web Token (La llave de acceso)
]
