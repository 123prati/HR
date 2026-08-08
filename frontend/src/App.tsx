import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatPopup from './components/ChatPopup';
import Dashboard from './pages/Dashboard';
import Leave from './pages/Leave';
import Employees from './pages/Employees';
import Policies from './pages/Policies';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.appShell}>
      <Sidebar />
      <main className={styles.content}>        
        <header className={styles.pageHeader}>
          <h1>PeopleHub — HR Portal</h1>
        </header>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/policies" element={<Policies />} />
        </Routes>
      </main>
      <ChatPopup />
    </div>
  );
}

export default App;
