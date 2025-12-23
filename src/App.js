import React, { useState, createContext } from 'react';
import LoginForm from './components/LoginForm';
import './App.css';

export const AuthContext = createContext();

function App() {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <div className="app">
        <h1>🔐 Login Authentication</h1>
        {!user ? <LoginForm /> : <p>Welcome, {user.username}!</p>}
      </div>
    </AuthContext.Provider>
  );
}

export default App;
