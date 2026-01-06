from django.urls import path, include
from rest_framework.routers import DefaultRouter

# Importamos tus ViewSets existentes Y la nueva vista de SubirNotas
from .views import (
    SolicitudIngresoViewSet,
    EstudianteViewSet,
    DocenteViewSet,
    ArchivoNotasViewSet,
    SubirNotasView  
)

router = DefaultRouter()

# Mantenemos tus rutas existentes (No borramos nada)
router.register(r'solicitudes', SolicitudIngresoViewSet, basename='solicitudes')
router.register(r'estudiantes', EstudianteViewSet, basename='estudiantes')
router.register(r'docentes', DocenteViewSet, basename='docentes')
router.register(r'archivos_notas', ArchivoNotasViewSet, basename='archivos')

urlpatterns = [
    # 1. Rutas automáticas del Router (CRUDs existentes)
    path('', include(router.urls)),
    
    # 2. NUEVA RUTA: La "tubería" para subir archivos desde el panel docente
    path('subir-notas/', SubirNotasView.as_view(), name='subir-notas'),
]