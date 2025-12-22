import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const InscripcionesTable = () => {
    // ESTADO: Lista de solicitudes
    const [solicitudes, setSolicitudes] = useState([]);
    
    // ESTADO: Datos del formulario de Nuevo Ingreso
    const [nuevaCedula, setNuevaCedula] = useState('');
    const [nuevoGrado, setNuevoGrado] = useState('1er Año');
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    // CARGAR DATOS AL INICIO
    useEffect(() => {
        fetchSolicitudes();
    }, []);

    const fetchSolicitudes = async () => {
        try {
            const response = await api.get('api/solicitudes/');
            setSolicitudes(response.data);
        } catch (error) {
            console.error("Error cargando solicitudes:", error);
        }
    };

    // FUNCIÓN: Guardar un nuevo ingreso
    const handleGuardar = async (e) => {
        e.preventDefault();
        try {
            await api.post('api/solicitudes/', {
                cedula: nuevaCedula,
                grado_ingreso: nuevoGrado
                // La fecha la pone el servidor automáticamente
            });
            alert("¡Solicitud registrada con éxito!");
            setNuevaCedula(''); // Limpiar campo
            setMostrarFormulario(false); // Cerrar formulario
            fetchSolicitudes(); // Recargar la lista
        } catch (error) {
            alert("Error: Verifica que la cédula no esté repetida.");
            console.error(error);
        }
    };

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Control de Nuevos Ingresos</h5>
                <button 
                    className="btn btn-light btn-sm text-success fw-bold"
                    onClick={() => setMostrarFormulario(!mostrarFormulario)}
                >
                    {mostrarFormulario ? '✖ Cancelar' : '+ Nuevo Ingreso'}
                </button>
            </div>
            
            <div className="card-body">
                {/* --- FORMULARIO DESPLEGABLE --- */}
                {mostrarFormulario && (
                    <div className="card mb-4 border-success">
                        <div className="card-body bg-light">
                            <h6 className="text-success fw-bold mb-3">Registrar Solicitud</h6>
                            <form onSubmit={handleGuardar} className="row g-3 align-items-end">
                                <div className="col-md-4">
                                    <label className="form-label">Cédula del Alumno</label>
                                    <input 
                                        type="text" className="form-control" 
                                        placeholder="Ej: 30.123.456" required
                                        value={nuevaCedula}
                                        onChange={(e) => setNuevaCedula(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Año a Ingresar</label>
                                    <select 
                                        className="form-select"
                                        value={nuevoGrado}
                                        onChange={(e) => setNuevoGrado(e.target.value)}
                                    >
                                        <option value="1er Año">1er Año</option>
                                        <option value="2do Año">2do Año</option>
                                        <option value="3er Año">3er Año</option>
                                        <option value="4to Año">4to Año</option>
                                        <option value="5to Año">5to Año</option>
                                    </select>
                                </div>
                                <div className="col-md-4">
                                    <button type="submit" className="btn btn-success w-100">
                                        💾 Guardar Solicitud
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* --- TABLA DE DATOS --- */}
                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead className="table-light">
                            <tr>
                                <th>Fecha Solicitud</th>
                                <th>Cédula</th>
                                <th>Año Solicitado</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {solicitudes.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center text-muted py-3">
                                        No hay solicitudes de ingreso registradas.
                                    </td>
                                </tr>
                            )}
                            {solicitudes.map((sol) => (
                                <tr key={sol.id}>
                                    <td>{sol.fecha_solicitud}</td>
                                    <td className="fw-bold">{sol.cedula}</td>
                                    <td><span className="badge bg-secondary">{sol.grado_ingreso}</span></td>
                                    <td>
                                        {sol.procesado 
                                            ? <span className="badge bg-success">Inscrito</span> 
                                            : <span className="badge bg-warning text-dark">Pendiente</span>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InscripcionesTable;