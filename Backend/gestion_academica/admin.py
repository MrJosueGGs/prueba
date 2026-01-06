from django.contrib import admin
from django.contrib import messages
from .models import (
    SolicitudIngreso, 
    Estudiante, 
    Docente, 
    ArchivoNotas
    
)

# --- ACCIÓN PARA INSCRIBIR ESTUDIANTES ---
@admin.action(description='✅ Aprobar e Inscribir Estudiantes Seleccionados')
def inscribir_estudiantes(modeladmin, request, queryset):
    count = 0
    errores = 0
    for solicitud in queryset:
        if solicitud.procesado:
            continue
        if Estudiante.objects.filter(cedula=solicitud.cedula).exists():
            modeladmin.message_user(request, f"La cédula {solicitud.cedula} ya existe.", level=messages.WARNING)
            errores += 1
            continue
        try:
            Estudiante.objects.create(
                cedula=solicitud.cedula,
                nombres=solicitud.nombres,
                apellidos=solicitud.apellidos,
                fecha_nacimiento=solicitud.fecha_nacimiento or "2000-01-01",
                direccion=solicitud.direccion,
                telefono=solicitud.telefono
            )
            solicitud.procesado = True
            solicitud.save()
            count += 1
        except Exception as e:
            errores += 1
            modeladmin.message_user(request, f"Error con {solicitud.cedula}: {str(e)}", level=messages.ERROR)
    modeladmin.message_user(request, f"Proceso finalizado: {count} inscritos, {errores} errores.", level=messages.SUCCESS)


# --- REGISTROS DEL PANEL ---

@admin.register(SolicitudIngreso)
class SolicitudIngresoAdmin(admin.ModelAdmin):
    list_display = ('cedula', 'nombres', 'apellidos', 'grado_ingreso', 'procesado')
    list_filter = ('grado_ingreso', 'procesado')
    search_fields = ('cedula', 'nombres')
    actions = [inscribir_estudiantes]

@admin.register(Estudiante)
class EstudianteAdmin(admin.ModelAdmin):
    list_display = ('cedula', 'nombres', 'apellidos', 'telefono')
    search_fields = ('cedula', 'apellidos')

@admin.register(Docente)
class DocenteAdmin(admin.ModelAdmin):
    # Agregamos 'user' para ver a qué usuario está vinculado
    list_display = ('cedula', 'nombres', 'apellidos', 'user', 'titulo', 'activo')
    list_filter = ('activo',)
    search_fields = ('nombres', 'cedula', 'apellidos')
    # Permitimos editar el campo JSON en el admin si fuera necesario
    raw_id_fields = ('user',)

@admin.register(ArchivoNotas)
class ArchivoNotasAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'docente', 'grado_target', 'fecha_subida')
    list_filter = ('grado_target', 'docente')

