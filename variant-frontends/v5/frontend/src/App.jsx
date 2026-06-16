import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Entry from './admin/Entry';
import Dashboard from './admin/Dashboard';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/admin" element={<Dashboard />} />
    </Routes>
  </BrowserRouter>
);
export default App;
