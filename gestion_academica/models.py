from django.db import models

class SolicitudIngreso(models.Model):
    cedula = models.CharField(max_length=15, unique=True, verbose_name="Cédula del Estudiante")
    grado_ingreso = models.CharField(max_length=50, verbose_name="Año a Cursar") # Ej: "1er Año"
    fecha_solicitud = models.DateField(auto_now_add=True, verbose_name="Fecha de Solicitud") 
    procesado = models.BooleanField(default=False, verbose_name="¿Ya fue inscrito?")

    def __str__(self):
        return f"Solicitud: {self.cedula} -> {self.grado_ingreso}"

# 2. PERIODO ESCOLAR (Necesario para organizar los años)
class PeriodoEscolar(models.Model):
    anio_inicio = models.IntegerField(verbose_name="Año Inicio")
    anio_fin = models.IntegerField(verbose_name="Año Fin")
    descripcion = models.CharField(max_length=100, blank=True)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.anio_inicio} - {self.anio_fin}"

# 3. GRADO Y SECCIÓN (Salones disponibles)
class GradoSeccion(models.Model):
    TURNOS = (('MAÑANA', 'Mañana'), ('TARDE', 'Tarde'))
    
    grado = models.CharField(max_length=20)
    seccion = models.CharField(max_length=5)
    turno = models.CharField(max_length=10, choices=TURNOS)

    def __str__(self):
        return f"{self.grado} '{self.seccion}' - {self.turno}"

# 4. ESTUDIANTE (Tabla definitiva)
# Aquí pasarán los datos DESPUÉS de aprobar la solicitud
class Estudiante(models.Model):
    cedula = models.CharField(max_length=15, primary_key=True, unique=True)
    nombres = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=100)
    fecha_nacimiento = models.DateField()
    direccion = models.TextField()
    telefono = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"

# 5. REPRESENTANTE
class Representante(models.Model):
    cedula = models.CharField(max_length=15, primary_key=True)
    nombres = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=100)
    telefono = models.CharField(max_length=20)
    parentesco = models.CharField(max_length=50) 
    estudiantes = models.ManyToManyField(Estudiante, related_name='representantes')

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"

# 6. PLANILLA DE INSCRIPCIÓN (Vincula todo)
class PlanillaInscripcion(models.Model):
    ESTADOS = (
        ('PENDIENTE', 'Pendiente'),
        ('APROBADA', 'Aprobada'),
        ('RECHAZADA', 'Rechazada'),
    )

    fecha = models.DateTimeField(auto_now_add=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default='PENDIENTE')
    
    estudiante = models.ForeignKey(Estudiante, on_delete=models.CASCADE)
    periodo = models.ForeignKey(PeriodoEscolar, on_delete=models.PROTECT)
    grado_seccion = models.ForeignKey(GradoSeccion, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"Inscripción: {self.estudiante} ({self.estado})"