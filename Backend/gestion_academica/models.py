from django.db import models
from django.conf import settings  # <--- IMPORTANTE PARA VINCULAR USUARIOS

# ==========================================
# 1. GESTIÓN DE INSCRIPCIONES (ASPIRANTES)
# ==========================================

class SolicitudIngreso(models.Model):
    cedula = models.CharField(max_length=15, unique=True, verbose_name="Cédula")
    nombres = models.CharField(max_length=100, verbose_name="Nombres", default="")
    apellidos = models.CharField(max_length=100, verbose_name="Apellidos", default="")
    fecha_nacimiento = models.DateField(verbose_name="Fecha de Nacimiento", null=True, blank=True)
    direccion = models.TextField(verbose_name="Dirección", default="No especificada")
    telefono = models.CharField(max_length=20, verbose_name="Teléfono", default="")
    grado_ingreso = models.CharField(max_length=50, verbose_name="Año a Cursar")
    fecha_solicitud = models.DateField(auto_now_add=True)
    procesado = models.BooleanField(default=False, verbose_name="¿Inscrito?")
    fecha_entrevista = models.DateTimeField(null=True, blank=True, verbose_name="Fecha Entrevista")

    def __str__(self):
        return f"{self.nombres} {self.apellidos} ({self.cedula})"

# ==========================================
# 2. GESTIÓN ACADÉMICA (CONFIGURACIÓN)
# ==========================================

class PeriodoEscolar(models.Model):
    anio_inicio = models.IntegerField(verbose_name="Año Inicio")
    anio_fin = models.IntegerField(verbose_name="Año Fin")
    descripcion = models.CharField(max_length=100, blank=True)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.anio_inicio} - {self.anio_fin}"

class GradoSeccion(models.Model):
    TURNOS = (('MAÑANA', 'Mañana'), ('TARDE', 'Tarde'))
    grado = models.CharField(max_length=20)
    seccion = models.CharField(max_length=5)
    turno = models.CharField(max_length=10, choices=TURNOS)

    def __str__(self):
        return f"{self.grado} '{self.seccion}' - {self.turno}"

# ==========================================
# 3. ESTUDIANTES Y REPRESENTANTES
# ==========================================

class Estudiante(models.Model):
    cedula = models.CharField(max_length=15, primary_key=True, unique=True)
    nombres = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=100)
    fecha_nacimiento = models.DateField()
    direccion = models.TextField()
    telefono = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"

class Representante(models.Model):
    cedula = models.CharField(max_length=15, primary_key=True)
    nombres = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=100)
    telefono = models.CharField(max_length=20)
    parentesco = models.CharField(max_length=50) 
    estudiantes = models.ManyToManyField(Estudiante, related_name='representantes')

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"

class PlanillaInscripcion(models.Model):
    ESTADOS = (('PENDIENTE', 'Pendiente'), ('APROBADA', 'Aprobada'), ('RECHAZADA', 'Rechazada'))
    fecha = models.DateTimeField(auto_now_add=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default='PENDIENTE')
    estudiante = models.ForeignKey(Estudiante, on_delete=models.CASCADE)
    periodo = models.ForeignKey(PeriodoEscolar, on_delete=models.PROTECT)
    grado_seccion = models.ForeignKey(GradoSeccion, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"Inscripción: {self.estudiante} ({self.estado})"

# ==========================================
# 4. GESTIÓN DOCENTE (CON USUARIO Y HORARIO JSON)
# ==========================================

class Docente(models.Model):
    # Enlace con el Login
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name="perfil_docente",
        null=True, blank=True
    )
    
    cedula = models.CharField(max_length=15, primary_key=True, unique=True, verbose_name="Cédula")
    nombres = models.CharField(max_length=100, verbose_name="Nombres")
    apellidos = models.CharField(max_length=100, verbose_name="Apellidos")
    titulo = models.CharField(max_length=100, verbose_name="Título / Especialidad")
    telefono = models.CharField(max_length=20, verbose_name="Teléfono", blank=True, null=True)
    
    anos_asignados = models.CharField(max_length=100, default="Todos", verbose_name="Años asignados")
    fecha_ingreso = models.DateField(auto_now_add=True)
    activo = models.BooleanField(default=True)

    # Cuadrícula tipo Excel
    horario_data = models.JSONField(default=dict, blank=True, verbose_name="Cuadrícula de Horario")

    def __str__(self):
        return f"Prof. {self.nombres} {self.apellidos}"

class ArchivoNotas(models.Model):
    docente = models.ForeignKey(Docente, related_name='archivos', on_delete=models.CASCADE)
    titulo = models.CharField(max_length=100)
    archivo = models.FileField(upload_to='notas_docentes/')
    fecha_subida = models.DateField(auto_now_add=True)
    grado_target = models.CharField(max_length=20)

    def __str__(self):
        return f"{self.titulo} - {self.docente}"