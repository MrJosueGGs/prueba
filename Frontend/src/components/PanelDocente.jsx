import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const PanelDocente = ({ onLogout }) => {
    // Estados del formulario
    const [archivo, setArchivo] = useState(null);
    const [titulo, setTitulo] = useState('');
    const [grado, setGrado] = useState('');
    const [mensaje, setMensaje] = useState('');
    
    // Estado para el historial (Lista de archivos)
    const [historial, setHistorial] = useState([]); 

    // URL BASE DE TU BACKEND (Django)
    // Importante: Esto le dice a React dónde buscar las fotos
    const BASE_URL = 'http://localhost:8000';

    // --- 1. FUNCIÓN PARA CARGAR EL HISTORIAL ---
    const cargarHistorial = async () => {
        try {
            const token = localStorage.getItem('access');
            const res = await api.get('gestion_academica/subir-notas/', {
                headers: { 'Authorization': `JWT ${token}` }
            });
            setHistorial(res.data); // Guardamos la lista que viene del servidor
        } catch (error) {
            console.error("Error cargando historial:", error);
        }
    };

    // --- 2. EFECTO: SE EJECUTA AL INICIAR LA PÁGINA ---
    useEffect(() => {
        cargarHistorial();
    }, []);

    const handleFileChange = (e) => {
        setArchivo(e.target.files[0]);
    };

    const handleSubirArchivo = async (e) => {
        e.preventDefault();
        
        if (!archivo || !titulo || !grado) {
            setMensaje('❌ Faltan datos obligatorios.');
            return;
        }

        const token = localStorage.getItem('access');
        const formData = new FormData();
        formData.append('titulo', titulo);
        formData.append('grado_target', grado);
        formData.append('archivo', archivo);

        try {
            setMensaje('⏳ Enviando...');
            await api.post('gestion_academica/subir-notas/', formData, {
                headers: { 
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `JWT ${token}` 
                },
            });

            setMensaje('✅ ¡ARCHIVO GUARDADO PERFECTAMENTE! 🎉');
            
            // Limpiar formulario
            setArchivo(null);
            setTitulo('');
            setGrado('');
            
            // ¡ACTUALIZAMOS LA LISTA AUTOMÁTICAMENTE!
            cargarHistorial(); 

        } catch (error) {
            console.error("Error:", error);
            if (error.response) setMensaje(`⚠️ Error (${error.response.status})`);
            else setMensaje(`❌ Error de conexión`);
        }
    };

    return (
        <div className="container-fluid bg-light min-vh-100 p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="text-primary fw-bold">Portal Docente</h2>
                    <p className="text-muted">Gestión Académica</p>
                </div>
                <button onClick={onLogout} className="btn btn-danger">Cerrar Sesión 🚪</button>
            </div>

            <div className="row">
                {/* COLUMNA IZQUIERDA: HORARIO */}
                <div className="col-md-7 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-warning text-dark fw-bold">📅 Mi Horario</div>
                        <div className="card-body bg-warning bg-opacity-10 d-flex flex-column justify-content-center align-items-center">
                            <h3 className="mb-3">🚧</h3>
                            <h5 className="text-muted">Módulo de Horario</h5>
                            <p className="text-center">Estamos trabajando en el visor de horarios.<br/>Próximamente verás tus clases aquí.</p>
                        </div>
                    </div>
                </div>

                {/* COLUMNA DERECHA: SUBIDA Y HISTORIAL */}
                <div className="col-md-5 mb-4">
                    {/* Formulario */}
                    <div className="card shadow border-primary mb-4">
                        <div className="card-header bg-primary text-white">📤 Subir Notas</div>
                        <div className="card-body">
                            {mensaje && <div className={`alert ${mensaje.includes('✅') ? 'alert-success' : 'alert-danger'} p-2`}>{mensaje}</div>}
                            <form onSubmit={handleSubirArchivo}>
                                <div className="mb-2">
                                    <input type="text" className="form-control" placeholder="Título (Ej: Lapso 1)" value={titulo} onChange={e => setTitulo(e.target.value)} />
                                </div>
                                <div className="mb-2">
                                    <input type="text" className="form-control" placeholder="Grado (Ej: 4to A)" value={grado} onChange={e => setGrado(e.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="file" className="form-control" onChange={handleFileChange} />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Subir 🚀</button>
                            </form>
                        </div>
                    </div>

                    {/* HISTORIAL REAL */}
                    <div className="card shadow-sm">
                        <div className="card-header bg-light fw-bold">📂 Archivos Recientes</div>
                        <ul className="list-group list-group-flush">
                            {historial.length === 0 ? (
                                <li className="list-group-item text-muted text-center py-4">No has subido archivos aún.</li>
                            ) : (
                                historial.map((item) => (
                                    <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                                        <div>
                                            <strong>{item.titulo}</strong>
                                            <br/>
                                            <small className="text-muted">{item.grado_target}</small>
                                        </div>
                                        {/* --- CAMBIO AQUÍ: Agregamos BASE_URL antes de item.archivo --- */}
                                        <a href={`${BASE_URL}${item.archivo}`} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary">
                                            ⬇️
                                        </a>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PanelDocente;