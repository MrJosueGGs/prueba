from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
# Importamos los modelos (Tablas)
from .models import Estudiante, SolicitudIngreso
# Importamos los traductores (Serializers)
from .serializers import EstudianteSerializer, SolicitudIngresoSerializer

# -----------------------------------------------------
# 1. VISTA DE ESTUDIANTES (Oficialmente Inscritos)
# -----------------------------------------------------
class EstudianteListView(APIView):
    def get(self, request):
        # Busca todos los estudiantes en la BD
        estudiantes = Estudiante.objects.all()
        # Los traduce a JSON
        serializer = EstudianteSerializer(estudiantes, many=True)
        # Responde al Frontend
        return Response(serializer.data)

# -----------------------------------------------------
# 2. VISTA DE SOLICITUDES (Cola de espera / Nuevos Ingresos)
# -----------------------------------------------------
# Usamos 'ListCreateAPIView' porque hace dos cosas automáticamente:
# - GET: Lista todas las solicitudes.
# - POST: Permite guardar una nueva solicitud.
class SolicitudIngresoView(generics.ListCreateAPIView):
    # Trae todas las solicitudes y ordena por fecha (las nuevas primero)
    queryset = SolicitudIngreso.objects.all().order_by('-fecha_solicitud')
    serializer_class = SolicitudIngresoSerializer