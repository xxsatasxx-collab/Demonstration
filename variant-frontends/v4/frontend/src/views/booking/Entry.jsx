import React from 'react';
import { Link } from 'react-router-dom';
const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>РћС„РѕСЂРјР»РµРЅРёРµ Р·Р°СЏРІРєРё</h2>
      <Link to="/dev-login" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px', marginRight: 8 }}>Р’РѕР№С‚Рё</Link>
      <Link to="/booking" className="btn-secondary" style={{ display: 'inline-block' }}>Р—Р°СЏРІРєР°</Link>
    </div>
  </div>
);
export default Entry;
