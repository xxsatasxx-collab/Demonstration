import React from 'react';
import { Link } from 'react-router-dom';

const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>Р›РёС‡РЅС‹Р№ РєР°Р±РёРЅРµС‚</h2>
      <p style={{ margin: '16px 0', fontSize: 14, color: 'var(--muted)' }}>
        Р”Р»СЏ С‚РµСЃС‚Р° РЅСѓР¶РµРЅ РІС…РѕРґ. Admin26 / Demo20 РёР»Рё СЃРІРѕР№ РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ.
      </p>
      <Link to="/dev-login" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px', marginRight: 8 }}>Р’РѕР№С‚Рё</Link>
      <Link to="/cabinet" className="btn-secondary" style={{ display: 'inline-block' }}>РљР°Р±РёРЅРµС‚</Link>
    </div>
  </div>
);
export default Entry;
