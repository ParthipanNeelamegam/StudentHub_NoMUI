import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Students from './pages/Students';
import Notes from './pages/Notes';
import Chat from './pages/Chat';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Navigate to="/students" replace />} />
        <Route path="/students" element={<Students />} />
        <Route path="/notes"    element={<Notes />} />
        <Route path="/chat"     element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
