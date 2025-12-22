# Archivo: backend/usuarios/models.py

from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    # Definimos los roles posibles
    ROLES = (
        ('ADMINISTRATIVO', 'Administrativo'),
        ('DOCENTE', 'Docente'),
        ('ESTUDIANTE', 'Estudiante'),
    )

    # Campo de Rol
    rol = models.CharField(max_length=20, choices=ROLES, default='ESTUDIANTE')
    
    # La cédula es obligatoria y única
    cedula = models.CharField(max_length=15, unique=True, null=True, verbose_name="Cédula de Identidad")

    # Banderas para permisos rápidos
    is_estudiante = models.BooleanField(default=False)
    is_administrativo = models.BooleanField(default=False)
    is_docente = models.BooleanField(default=False)

    class Meta:
        verbose_name = 'Usuario del Sistema'
