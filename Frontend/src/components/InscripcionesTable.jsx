import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const InscripcionesTable = () => {
    const [solicitudes, setSolicitudes] = useState([]);
    
    // ESTADOS DEL FORMULARIO
    const [cedula, setCedula] = useState('');
    const [nombres, setNombres] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [fechaNacimiento, setFechaNacimiento] = useState(''); // <--- Nuevo
    const [direccion, setDireccion] = useState('');             // <--- Nuevo
    const [telefono, setTelefono] = useState('');               // <--- Nuevo
    const [grado, setGrado] = useState('1er Año');
    
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => { fetchSolicitudes(); }, []);

    const fetchSolicitudes = async () => {
        try {
            const response = await api.get('api/solicitudes/');
            setSolicitudes(response.data);
        } catch (error) { console.error(error); }
    };

    const handleGuardar = async (e) => {
        e.preventDefault();
        try {
            await api.post('api/solicitudes/', {
                cedula, nombres, apellidos, grado_ingreso: grado,
                fecha_nacimiento: fechaNacimiento, // <--- Enviar
                direccion,                         // <--- Enviar
                telefono                           // <--- Enviar
            });
            alert("¡Solicitud registrada con éxito!");
            // Limpiar todo
            setCedula(''); setNombres(''); setApellidos(''); 
            setFechaNacimiento(''); setDireccion(''); setTelefono('');
            setMostrarFormulario(false);
            fetchSolicitudes();
        } catch (error) {
            alert("Error al guardar. Revisa los datos.");
        }
    };

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Control de Nuevos Ingresos</h5>
                <button className="btn btn-light btn-sm text-success fw-bold" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
                    {mostrarFormulario ? '✖ Cancelar' : '+ Nuevo Ingreso'}
                </button>
            </div>
            
            <div className="card-body">
                {mostrarFormulario && (
                    <div className="card mb-4 border-success">
                        <div className="card-body bg-light">
                            <h6 className="text-success fw-bold mb-3">Datos del Estudiante</h6>
                            <form onSubmit={handleGuardar} className="row g-3">
                                <div className="col-md-3">
                                    <label className="form-label">Cédula</label>
                                    <input type="text" className="form-control" required value={cedula} onChange={(e) => setCedula(e.target.value)} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Nombres</label>
                                    <input type="text" className="form-control" required value={nombres} onChange={(e) => setNombres(e.target.value)} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Apellidos</label>
                                    <input type="text" className="form-control" required value={apellidos} onChange={(e) => setApellidos(e.target.value)} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Fecha Nacimiento</label>
                                    <input type="date" className="form-control" required value={fechaNacimiento} onChange={(e) => setFechaNacimiento(e.target.value)} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Dirección</label>
                                    <input type="text" className="form-control" required value={direccion} onChange={(e) => setDireccion(e.target.value)} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Teléfono</label>
                                    <input type="text" className="form-control" required value={telefono} onChange={(e) => setTelefono(e.target.value)} />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Año a Cursar</label>
                                    <select className="form-select" value={grado} onChange={(e) => setGrado(e.target.value)}>
                                        <option>1er Año</option>
                                        <option>2do Año</option>
                                        <option>3er Año</option>
                                        <option>4to Año</option>
                                        <option>5to Año</option>
                                    </select>
                                </div>
                                <div className="col-12 text-end">
                                    <button type="submit" className="btn btn-success">💾 Guardar Solicitud</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Cédula</th>
                                <th>Nombre Completo</th>
                                <th>Año</th>
                                <th>Entrevista (Admin)</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {solicitudes.map((sol) => (
                                <tr key={sol.id}>
                                    <td className="fw-bold">{sol.cedula}</td>
                                    <td>{sol.nombres} {sol.apellidos}</td>
                                    <td><span className="badge bg-secondary">{sol.grado_ingreso}</span></td>
                                    <td>
                                        {sol.fecha_entrevista 
                                            ? <span className="text-primary fw-bold">{new Date(sol.fecha_entrevista).toLocaleDateString()}</span>
                                            : <span className="text-muted small">Pendiente</span>
                                        }
                                    </td>
                                    <td>
                                        {sol.procesado 
                                            ? <span className="badge bg-success">Inscrito</span> 
                                            : <span className="badge bg-warning text-dark">En Proceso</span>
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