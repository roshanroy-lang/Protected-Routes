import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'
import axios from 'axios'

function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const register = () => {
        axios.post('http://localhost:8000/register/', {
            username: username,
            password: password
        })
            .then(res => {
                navigate('/login')
            })
            .catch(err => {
                console.log(err)
            })
    }

    return (
        <div className="page-container">
            <div className="auth-card">
                <h2>Create your account</h2>
                <div className="form-group">
                    <label>Username</label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="btn" onClick={register}>Register</button>
                <p className="form-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    )
}

export default Register