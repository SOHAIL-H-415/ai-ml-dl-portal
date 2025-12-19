import React from 'react';
import { BrowserRouter, Routes, Route, HashRouter } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Curriculum from './pages/Curriculum';
import WeekView from './pages/WeekView';
import Dashboard from './pages/Dashboard';
import Contests from './pages/Contests';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Curriculum />} />
          <Route path="week/:id" element={<WeekView />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="contests" element={<Contests />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
