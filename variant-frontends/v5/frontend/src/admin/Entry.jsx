import React from 'react';
import { Link } from 'react-router-dom';
const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>РџР°РЅРµР»СЊ Р°РґРјРёРЅРёСЃС‚СЂР°С‚РѕСЂР°</h2>
      <p style={{ margin: '16px 0', fontSize: 14, color: 'var(--muted)' }}>Admin26 / Demo20</p>
      <Link to="/admin" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 28px' }}>РћС‚РєСЂС‹С‚СЊ Р°РґРјРёРЅРєСѓ</Link>
    </div>
  </div>
);
export default Entry;
