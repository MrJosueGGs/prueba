from djoser.serializers import UserCreateSerializer as BaseUserCreateSerializer
from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserCreateSerializer(BaseUserCreateSerializer):
    class Meta(BaseUserCreateSerializer.Meta):
        model = User
        # Agregamos 'cedula' y 'rol' para que se puedan enviar al registrarse
        fields = ('id', 'username', 'email', 'password', 'cedula', 'rol', 'nombres', 'apellidos')