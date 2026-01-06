from rest_framework import serializers
from .models import SolicitudIngreso, Estudiante, Docente, ArchivoNotas

# Serializador para Solicitudes
class SolicitudIngresoSerializer(serializers.ModelSerializer):
    class Meta:
        model = SolicitudIngreso
        fields = '__all__'

# Serializador para Estudiantes
class EstudianteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Estudiante
        fields = '__all__'

# Serializador para Docentes
class DocenteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Docente
        fields = '__all__'

# Serializador para Archivos de Notas (El nuevo)
class ArchivoNotasSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArchivoNotas
        fields = '__all__'