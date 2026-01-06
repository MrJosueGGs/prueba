from django.contrib import admin
from .models import UserAccount

# Esto hace que aparezca la tabla de Usuarios en el panel
@admin.register(UserAccount)
class UserAccountAdmin(admin.ModelAdmin):
    list_display = ('email', 'first_name', 'last_name', 'is_staff', 'id')
    search_fields = ('email', 'first_name', 'last_name')
    list_filter = ('is_staff', 'is_superuser')