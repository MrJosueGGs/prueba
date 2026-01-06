import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

const Login = () => {
    // Usaremos 'email' en lugar de username para que sea más claro
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            console.log("Enviando datos al servidor...");
            
            // 🔍 TRUCO UNIVERSAL (DOBLE ENVÍO):
            // Enviamos el correo en AMBOS campos. 
            // Así, si el backend pide 'email', lo tiene. Si pide 'username', también lo tiene.
            const payload = {
                email: email,
                username: email, 
                password: password
            };

            const response = await api.post('auth/jwt/create/', payload);

            // Si el login es correcto (Status 200)
            if (response.status === 200) {
                console.log("¡Login exitoso!", response.data);
                
                // Guardamos los tokens
                localStorage.setItem('access', response.data.access); // O 'token' según tu preferencia
                localStorage.setItem('refresh', response.data.refresh);
                localStorage.setItem('usuario', email);

                // Redirigimos al Dashboard
                console.log("Redirigiendo al Dashboard...");
                navigate('/dashboard');
            }
        } catch (err) {
            console.error("Error en login:", err);
            
            // Mensaje de error inteligente
            if (err.response && err.response.status === 400) {
                // Si es error 400, mostramos qué dice el servidor para depurar
                console.log("Detalle del error 400:", err.response.data);
                setError('Error de validación (Revisar consola)');
            } else if (err.response && err.response.status === 401) {
                setError('Usuario o contraseña incorrectos');
            } else {
                setError('Error de conexión con el servidor');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100 mt-5">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <div className="text-center mb-4">
                    <h3 className="text-primary fw-bold">U.E.N. José Ángel Álamo</h3>
                    <p className="text-muted">Acceso al Sistema</p>
                </div>

                {error && <div className="alert alert-danger text-center">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Correo Electrónico</label>
                        <input 
                            type="email" 
                            className="form-control"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ejemplo@correo.com"
                            required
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
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                        {loading ? 'Verificando...' : 'ENTRAR'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;