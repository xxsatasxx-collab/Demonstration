import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Entry from './auth/Entry';
import RegisterForm from './auth/RegisterForm';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/register" element={<RegisterForm />} />
    </Routes>
  </BrowserRouter>
);
export default App;
