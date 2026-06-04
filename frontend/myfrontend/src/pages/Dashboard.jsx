import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem('access')
        navigate('/login')
    }

    return (
        <div className="page-container dashboard-page">
            <div className="welcome-card">
                <div className="welcome-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome to your secure dashboard. Track tasks, session status, and account activity from one place.</p>
                    </div>
                    <button className="logout-btn" onClick={logout}>Logout</button>
                </div>
            </div>
            <div className="dashboard-grid">
                <div className="stat-card">
                    <h3>Profile status</h3>
                    <p>Protected</p>
                </div>
                <div className="stat-card">
                    <h3>Recent activity</h3>
                    <p>Last login successful</p>
                </div>
                <div className="stat-card">
                    <h3>Access token</h3>
                    <p>{localStorage.getItem('access') ? 'Available' : 'Missing'}</p>
                </div>
            </div>
            <div className="dashboard-content">
                <h2>Today’s tasks</h2>
                <ul>
                    <li>Verify your registered account and test login/logout flows.</li>
                    <li>Build the next protected page for user profile data.</li>
                    <li>Add form validations to registration and login pages.</li>
                    <li>Secure backend routes using JWT middleware.</li>
                </ul>
            </div>
            <div className="dashboard-content dashboard-tips">
                <h2>Quick tips</h2>
                <ul>
                    <li>Use the token stored in localStorage for authenticated API calls.</li>
                    <li>Keep your backend running from the correct virtualenv.</li>
                    <li>Refresh the browser after backend changes to avoid stale state.</li>
                </ul>
            </div>
        </div>
    )
}

export default Dashboard