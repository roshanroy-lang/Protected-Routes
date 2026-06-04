import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'
import axios from 'axios'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const login = () => {
        axios.post('http://localhost:8000/login/', {
            username: username,
            password: password
        })
            .then(res => {
                localStorage.setItem('access', res.data.access)
                navigate('/dashboard')
            })
            .catch(err => {
                console.log(err)
            })
    }

    return (
        <div className="page-container">
            <div className="auth-card">
                <h2>Welcome back</h2>
                <p className="card-subtitle">Sign in to continue to your dashboard.</p>
                <div className="form-group">
                    <label>Username</label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="btn" onClick={login}>Login</button>
                <p className="form-footer">
                    New here? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </div>
    )
}

export default Login