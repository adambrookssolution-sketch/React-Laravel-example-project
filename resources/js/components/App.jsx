import React, { useState, useEffect } from 'react';

function App() {
    const [status, setStatus] = useState('Loading...');

    useEffect(() => {
        fetch('/api/')
            .then(res => res.json())
            .then(data => setStatus(data.message))
            .catch(() => setStatus('Error connecting to API'));
    }, []);

    return (
        <div className="app-container">
            <header>
                <h1>Laravel React Application</h1>
            </header>
            <main>
                <p>API Status: {status}</p>
            </main>
        </div>
    );
}

export default App;
