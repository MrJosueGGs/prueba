import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const EstudiantesTable = () => {
    const [estudiantes, setEstudiantes] = useState([]);

    useEffect(() => {
        const fetchEstudiantes = async () => {
            try {
                const response = await api.get('api/estudiantes/');
                setEstudiantes(response.data);
            } catch (error) {
                console.error("Error al cargar estudiantes:", error);
            }
        };
        fetchEstudiantes();
    }, []);

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">🎓 Listado de Estudiantes Matriculados</h5>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Cédula</th>
                                <th>Nombres</th>
                                <th>Apellidos</th>
                                <th>Teléfono</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {estudiantes.length === 0 && (
                                <tr><td colSpan="5" className="text-center">No hay estudiantes inscritos aún.</td></tr>
                            )}
                            {estudiantes.map((est) => (
                                <tr key={est.cedula}>
                                    <td className="fw-bold">{est.cedula}</td>
                                    <td>{est.nombres}</td>
                                    <td>{est.apellidos}</td>
                                    <td>{est.telefono || '-'}</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary">Ver Ficha</button>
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

export default EstudiantesTable;