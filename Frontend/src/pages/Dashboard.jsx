import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

// Importamos los componentes (Asegúrate de tenerlos o comenta si alguno falta)
// Si no tienes el componente Sidebar separado, mantenlo como lo tenías antes, 
// pero aquí asumo que quieres separar las vistas.
import PanelDocente from '../components/PanelDocente'; // <--- El que creamos antes (Tabla Amarilla)

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [isStaff, setIsStaff] = useState(false); // ¿Es Admin?
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const checkUserRole = async () => {
            try {
                // 1. Preguntamos al servidor: "¿Quién soy?"
                const res = await api.get('auth/users/me/');
                
                console.log("Datos del usuario:", res.data);
                setUser(res.data);
                setIsStaff(res.data.is_staff); // Djoser nos dice si es staff (admin) o no
                
            } catch (err) {
                console.error("Error verificando rol:", err);
                setError('No se pudo verificar tu identidad.');
                // Si falla la verificación, mejor sacarlo al login
                // navigate('/login'); 
            } finally {
                setLoading(false);
            }
        };

        checkUserRole();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('usuario');
        navigate('/login');
    };

    if (loading) return <div className="text-center mt-5">Cargando sistema...</div>;

    // --- VISTA 1: SI ES PROFESOR (No es Staff) ---
    if (!isStaff) {
        return (
            <div>
                {/* Aquí mostramos DIRECTAMENTE el Panel Docente */}
                {/* Pasamos la función logout para que el botón del panel funcione */}
                <PanelDocente onLogout={handleLogout} /> 
            </div>
        );
    }

    // --- VISTA 2: SI ES ADMINISTRADOR (Es Staff) ---
    return (
        <div className="d-flex">
            {/* BARRA LATERAL (Sidebar) DEL ADMIN */}
            <div className="bg-dark text-white vh-100 p-3" style={{ width: '250px' }}>
                <h4>José Ángel Álamo</h4>
                <hr />
                <ul className="nav flex-column">
                    <li className="nav-item mb-2"><a href="#" className="nav-link text-white">🏠 Inicio</a></li>
                    <li className="nav-item mb-2"><a href="#" className="nav-link text-white">🎓 Estudiantes</a></li>
                    <li className="nav-item mb-2"><a href="#" className="nav-link text-white">👨‍🏫 Docentes</a></li>
                    <li className="nav-item mb-2"><a href="#" className="nav-link text-white">📝 Inscripciones</a></li>
                </ul>
                <button onClick={handleLogout} className="btn btn-danger w-100 mt-5">
                    Cerrar Sesión
                </button>
            </div>

            {/* CONTENIDO PRINCIPAL DEL ADMIN */}
            <div className="flex-grow-1 p-4 bg-light">
                {error && <div className="alert alert-danger">{error}</div>}
                <h1>Bienvenido, Administrador</h1>
                <p>Selecciona una opción del menú para gestionar el liceo.</p>
                
                {/* Aquí podrías poner estadísticas o gráficas de admin */}
                <div className="row mt-4">
                    <div className="col-md-4">
                        <div className="card text-white bg-primary mb-3">
                            <div className="card-header">Estudiantes</div>
                            <div className="card-body">
                                <h5 className="card-title">Gestionar</h5>
                            </div>
                        </div>
                    </div>
                    {/* Más tarjetas... */}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;