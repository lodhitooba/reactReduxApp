import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import UserList from './components/UserList';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <span className="navbar-brand">
              <i className="bi bi-mortarboard-fill me-2"></i>
              Student Management System
            </span>
          </div>
        </nav>
        <main>
          <UserList />
        </main>
      </div>
    </Provider>
  );
}

export default App;
