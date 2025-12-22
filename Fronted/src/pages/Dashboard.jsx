import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentsTable from '../components/StudentsTable'; // <--- Importamos la tabla

const Dashboard = () => {
    const navigate = useNavigate();
    const usuario = localStorage.getItem('usuario') || 'Usuario';
    
    // ESTADO: Controla qué pantalla estamos viendo ('inicio', 'estudiantes', 'docentes')
    const [activeView, setActiveView] = useState('inicio');

    const handleLogout = () => {
        localStorage.clear(); // Limpia todo (tokens y usuario)
        navigate('/login');
    };

    // FUNCIÓN: Decide qué mostrar en la parte derecha
    const renderContent = () => {
        switch (activeView) {
            case 'inicio':
                return (
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h2 className="text-primary">Bienvenido, {usuario}</h2>
                            <p className="lead">Selecciona una opción del menú para comenzar.</p>
                            <div className="row mt-4">
                                <div className="col-md-4">
                                    <div className="card text-white bg-primary mb-3">
                                        <div className="card-header">Estudiantes</div>
                                        <div className="card-body"><h3 className="card-title">0</h3></div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="card text-white bg-success mb-3">
                                        <div className="card-header">Inscripciones</div>
                                        <div className="card-body"><h3 className="card-title">0</h3></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'estudiantes':
                return <StudentsTable />; // <--- Aquí mostramos el componente que creamos
            
            case 'docentes':
                return <div className="alert alert-info">Módulo de Docentes en construcción...</div>;
            
            case 'inscripciones':
                return <div className="alert alert-warning">Módulo de Inscripciones en construcción...</div>;

            default:
                return <div>Opción no válida</div>;
        }
    };

    return (
        <div className="d-flex" style={{ height: '100vh', overflow: 'hidden' }}>
            {/* --- SIDEBAR --- */}
            <div className="bg-dark text-white p-3 d-flex flex-column" style={{ width: '260px', minWidth: '260px' }}>
                <h4 className="mb-4 text-center fw-bold">🎓 José Ángel Álamo</h4>
                <hr className="text-secondary" />
                
                <ul className="nav nav-pills flex-column mb-auto">
                    <li className="nav-item mb-2">
                        <button 
                            className={`nav-link text-white w-100 text-start ${activeView === 'inicio' ? 'active' : ''}`}
                            onClick={() => setActiveView('inicio')}
                        >
                            🏠 Inicio
                        </button>
                    </li>
                    <li className="nav-item mb-2">
                        <button 
                            className={`nav-link text-white w-100 text-start ${activeView === 'estudiantes' ? 'active' : ''}`}
                            onClick={() => setActiveView('estudiantes')}
                        >
                            🎓 Estudiantes
                        </button>
                    </li>
                    <li className="nav-item mb-2">
                        <button 
                            className={`nav-link text-white w-100 text-start ${activeView === 'docentes' ? 'active' : ''}`}
                            onClick={() => setActiveView('docentes')}
                        >
                            👨‍🏫 Docentes
                        </button>
                    </li>
                    <li className="nav-item mb-2">
                        <button 
                            className={`nav-link text-white w-100 text-start ${activeView === 'inscripciones' ? 'active' : ''}`}
                            onClick={() => setActiveView('inscripciones')}
                        >
                            📄 Inscripciones
                        </button>
                    </li>
                </ul>

                <button onClick={handleLogout} className="btn btn-outline-danger w-100 mt-3">
                    Cerrar Sesión
                </button>
            </div>

            {/* --- CONTENIDO DINÁMICO --- */}
            <div className="flex-grow-1 p-4 bg-light" style={{ overflowY: 'auto' }}>
                {renderContent()}
            </div>
        </div>
    );
};

export default Dashboard;