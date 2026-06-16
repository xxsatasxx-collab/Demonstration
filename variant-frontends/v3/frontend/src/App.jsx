import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Entry from './cabinet/Entry';
import QuickLogin from './dev/QuickLogin';
import CabinetScreen from './cabinet/CabinetScreen';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/dev-login" replace />;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/dev-login" element={<QuickLogin />} />
      <Route path="/cabinet" element={<PrivateRoute><CabinetScreen /></PrivateRoute>} />
    </Routes>
  </BrowserRouter>
);
export default App;
