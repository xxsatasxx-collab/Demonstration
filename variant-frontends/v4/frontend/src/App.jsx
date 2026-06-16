import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Entry from './views/booking/Entry';
import QuickLogin from './dev/QuickLogin';
import CreateBooking from './views/booking/CreateBooking';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/dev-login" replace />;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/dev-login" element={<QuickLogin />} />
      <Route path="/booking" element={<PrivateRoute><CreateBooking /></PrivateRoute>} />
    </Routes>
  </BrowserRouter>
);
export default App;
