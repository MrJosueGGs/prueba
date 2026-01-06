from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated

# Importamos modelos y serializadores
from .models import SolicitudIngreso, Estudiante, Docente, ArchivoNotas
from .serializers import (
    SolicitudIngresoSerializer,
    EstudianteSerializer,
    DocenteSerializer,
    ArchivoNotasSerializer
)

# --- VIEWSETS ANTERIORES ---
class SolicitudIngresoViewSet(viewsets.ModelViewSet):
    queryset = SolicitudIngreso.objects.all()
    serializer_class = SolicitudIngresoSerializer

class EstudianteViewSet(viewsets.ModelViewSet):
    queryset = Estudiante.objects.all()
    serializer_class = EstudianteSerializer

class DocenteViewSet(viewsets.ModelViewSet):
    queryset = Docente.objects.all()
    serializer_class = DocenteSerializer

class ArchivoNotasViewSet(viewsets.ModelViewSet):
    queryset = ArchivoNotas.objects.all()
    serializer_class = ArchivoNotasSerializer

# --- VISTA INTELIGENTE DE SUBIDA Y LECTURA ---
class SubirNotasView(APIView):
    parser_classes = (MultiPartParser, FormParser)
    permission_classes = [IsAuthenticated]

    # 1. MÉTODO PARA ENVIAR (Ya lo tenías, sigue igual)
    def post(self, request, *args, **kwargs):
        try:
            docente = Docente.objects.get(user=request.user)
        except Docente.DoesNotExist:
            return Response({"error": "No eres un docente registrado."}, status=403)

        data = request.data.copy()
        data['docente'] = docente.pk  
        
        serializer = ArchivoNotasSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    # 2. NUEVO MÉTODO PARA LEER (GET) - ¡ESTO ES LO NUEVO!
    def get(self, request, *args, **kwargs):
        try:
            # Buscamos quién es el profe
            docente = Docente.objects.get(user=request.user)
            
            # Buscamos SUS archivos (los últimos 5, ordenados del más nuevo al más viejo)
            mis_archivos = ArchivoNotas.objects.filter(docente=docente).order_by('-id')[:5]
            
            # Los convertimos a JSON
            serializer = ArchivoNotasSerializer(mis_archivos, many=True)
            return Response(serializer.data, status=200)
            
        except Docente.DoesNotExist:
            return Response([], status=200)