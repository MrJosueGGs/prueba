from rest_framework import serializers
from .models import Estudiante, SolicitudIngreso

# Serializador para Estudiantes
class EstudianteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Estudiante
        fields = '__all__'

# Serializador para Solicitudes (ESTE ES EL QUE NECESITA LA VISTA NUEVA)
class SolicitudIngresoSerializer(serializers.ModelSerializer):
    class Meta:
        model = SolicitudIngreso
        fields = '__all__'