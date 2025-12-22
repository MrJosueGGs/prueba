import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom'; // <--- 1. Importante que esto esté aquí
import { jwtDecode } from "jwt-decode";

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate(); // <--- 2. Activamos la herramienta de navegación

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            console.log("Enviando datos...");
            const response = await api.post('auth/jwt/create/', {
                username,
                password
            });

            // Si el servidor responde "OK" (200)
            if (response.status === 200) {
                console.log("Login correcto, guardando tokens...");
                
                // Guardamos las llaves de acceso
                localStorage.setItem('token', response.data.access);
                localStorage.setItem('refresh', response.data.refresh);
                localStorage.setItem('usuario', username);

                // 3. ¡NOS VAMOS AL DASHBOARD!
                console.log("Redirigiendo...");
                navigate('/dashboard');
            }
        } catch (err) {
            console.error("Error en login:", err);
            setError('Usuario o contraseña incorrectos');
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100 mt-5">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <div className="text-center mb-4">
                    <h3 className="text-primary fw-bold">U.E.N. José Ángel Álamo</h3>
                    <p className="text-muted">Acceso al Sistema</p>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Usuario</label>
                        <input 
                            type="text" 
                            className="form-control"
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ej: admin"
                            autoFocus
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Contraseña</label>
                        <input 
                            type="password" 
                            className="form-control"
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="******"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2">
                        ENTRAR
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;