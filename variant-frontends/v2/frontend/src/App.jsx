import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Entry from './features/auth/Entry';
import LoginForm from './features/auth/LoginForm';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/login" element={<LoginForm />} />
    </Routes>
  </BrowserRouter>
);
export default App;
