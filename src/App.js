import React from 'react';
import { UserProvider } from './context/UserContext';
import UserList from './components/UserList';
import './App.css';

function App() {
  return (
    <UserProvider>
      <div className="App">
        <header className="App-header">
          <h1>User List CRUD Application</h1>
        </header>
        <main>
          <UserList />
        </main>
      </div>
    </UserProvider>
  );
}

export default App;