import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const DocentesTable = () => {
    const [docentes, setDocentes] = useState([]);
    const [yearFilter, setYearFilter] = useState('Todos'); 
    const [selectedDocente, setSelectedDocente] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDocentes = async () => {
            try {
                // Pedimos los datos al backend
                const res = await api.get('api/docentes/');
                console.log("Docentes cargados:", res.data); // Muestra datos en consola (F12)
                setDocentes(res.data);
            } catch (err) {
                console.error("Error cargando docentes:", err);
                setError("No se pudo conectar con el servidor. Revisa que el Backend esté corriendo.");
            } finally {
                setLoading(false);
            }
        };
        fetchDocentes();
    }, []);

    // 1. PANTALLA DE CARGA
    if (loading) return <div className="alert alert-info m-4">⏳ Cargando profesores...</div>;

    // 2. PANTALLA DE ERROR
    if (error) return <div className="alert alert-danger m-4">❌ Error: {error}</div>;

    // Lógica segura de filtrado
    const docentesFiltrados = yearFilter === 'Todos' 
        ? docentes 
        : docentes.filter(d => d.anos_asignados && d.anos_asignados.includes(yearFilter));

    return (
        <div className="container-fluid p-0">
            {/* --- BOTONES DE FILTRO (AÑOS) --- */}
            <div className="btn-group w-100 mb-4 shadow-sm" role="group">
                {['Todos', '1er Año', '2do Año', '3er Año', '4to Año', '5to Año'].map((year) => (
                    <button 
                        key={year}
                        type="button" 
                        className={`btn ${yearFilter === year ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => { setYearFilter(year); setSelectedDocente(null); }}
                    >
                        {year}
                    </button>
                ))}
            </div>

            <div className="row">
                {/* --- LISTA IZQUIERDA --- */}
                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                            <h6 className="mb-0">👨‍🏫 Lista - {yearFilter}</h6>
                            <span className="badge bg-secondary">{docentesFiltrados.length}</span>
                        </div>
                        <div className="list-group list-group-flush" style={{maxHeight: '70vh', overflowY: 'auto'}}>
                            {docentesFiltrados.length === 0 && (
                                <div className="p-4 text-center text-muted">
                                    No hay docentes registrados para {yearFilter}.
                                </div>
                            )}
                            
                            {docentesFiltrados.map((doc) => (
                                <button 
                                    key={doc.cedula}
                                    className={`list-group-item list-group-item-action ${selectedDocente?.cedula === doc.cedula ? 'active' : ''}`}
                                    onClick={() => setSelectedDocente(doc)}
                                >
                                    <div className="d-flex w-100 justify-content-between">
                                        <h6 className="mb-1">{doc.nombres} {doc.apellidos}</h6>
                                    </div>
                                    <small className="text-truncate d-block">{doc.titulo}</small>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- DETALLE DERECHA --- */}
                <div className="col-md-8">
                    {selectedDocente ? (
                        <div className="card shadow-sm border-primary">
                            <div className="card-header bg-primary text-white">
                                <h5 className="mb-0">Ficha: {selectedDocente.nombres} {selectedDocente.apellidos}</h5>
                            </div>
                            <div className="card-body">
                                <div className="mb-4">
                                    <strong>Especialidad:</strong> {selectedDocente.titulo} <br/>
                                    <strong>Teléfono:</strong> {selectedDocente.telefono || 'No registrado'} <br/>
                                    <strong>Años asignados:</strong> {selectedDocente.anos_asignados}
                                </div>

                                {/* SECCIÓN ARCHIVOS */}
                                <h6 className="text-primary border-bottom pb-2">📂 Archivos de Notas</h6>
                                {selectedDocente.archivos && selectedDocente.archivos.length > 0 ? (
                                    <ul className="list-group mb-4">
                                        {selectedDocente.archivos.map((file) => (
                                            <li key={file.id} className="list-group-item d-flex justify-content-between align-items-center">
                                                <span>
                                                    📄 {file.titulo} <small className="text-muted">({file.grado_target})</small>
                                                </span>
                                                <a href={file.archivo} target="_blank" rel="noreferrer" className="btn btn-sm btn-success">
                                                    ⬇ Descargar
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="alert alert-light border mb-4">
                                        <small>Este docente no ha cargado notas todavía.</small>
                                    </div>
                                )}

                                {/* SECCIÓN HORARIOS */}
                                <h6 className="text-primary border-bottom pb-2">📅 Horario Semanal</h6>
                                {selectedDocente.horarios && selectedDocente.horarios.length > 0 ? (
                                    <table className="table table-bordered table-sm">
                                        <thead className="table-light">
                                            <tr><th>Día</th><th>Hora</th><th>Materia</th><th>Sección</th></tr>
                                        </thead>
                                        <tbody>
                                            {selectedDocente.horarios.map((h) => (
                                                <tr key={h.id}>
                                                    <td>{h.dia}</td>
                                                    <td>{h.hora_inicio && h.hora_inicio.slice(0,5)} - {h.hora_fin && h.hora_fin.slice(0,5)}</td>
                                                    <td>{h.materia}</td>
                                                    <td>{h.seccion}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="alert alert-light border">
                                        <small>No tiene horario asignado en el sistema.</small>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        // ESTADO VACÍO (Cuando no has seleccionado a nadie)
                        <div className="d-flex flex-column align-items-center justify-content-center h-100 p-5 bg-light border rounded text-muted">
                            <h2 style={{fontSize: '3rem'}}>👈</h2>
                            <h4>Selecciona un Docente</h4>
                            <p>Haz clic en un nombre de la lista izquierda para ver sus notas y horarios.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DocentesTable;