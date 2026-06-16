# Generate 5 isolated frontend trees — ONE module each, no full MainPage
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Out = Join-Path $Root 'variant-frontends'
$BaseFe = Join-Path $Root 'frontend'
$Mods = Join-Path $Root 'modules'
$Tpl = Join-Path $Root 'scripts\templates'

if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
New-Item -ItemType Directory -Path $Out -Force | Out-Null

function Copy-BaseFrontend($destFe) {
    New-Item -ItemType Directory -Path $destFe -Force | Out-Null
    foreach ($f in @('package.json', 'vite.config.js', 'index.html')) {
        Copy-Item (Join-Path $BaseFe $f) $destFe -Force
    }
    if (Test-Path (Join-Path $BaseFe 'images')) {
        Copy-Item (Join-Path $BaseFe 'images') (Join-Path $destFe 'images') -Recurse -Force
    }
    $src = Join-Path $destFe 'src'
    New-Item -ItemType Directory -Path $src -Force | Out-Null
    Copy-Item (Join-Path $BaseFe 'src\main.jsx') $src -Force
    Copy-Item (Join-Path $BaseFe 'src\api') (Join-Path $src 'api') -Recurse -Force
    New-Item -ItemType Directory -Path (Join-Path $src 'styles') -Force | Out-Null
    Copy-Item (Join-Path $BaseFe 'src\styles\global.css') (Join-Path $src 'styles\global.css') -Force
}

function Write-App($path, $content) {
    Set-Content -Path $path -Value $content -Encoding UTF8
}

function Fix-ModuleFile($path, $replacements) {
    $c = Get-Content $path -Raw -Encoding UTF8
    foreach ($kv in $replacements.GetEnumerator()) { $c = $c -replace [regex]::Escape($kv.Key), $kv.Value }
    Set-Content -Path $path -Value $c -Encoding UTF8
}

# --- V1: only Registration ---
$fe1 = Join-Path $Out 'v1\frontend'
Copy-BaseFrontend $fe1
$src1 = Join-Path $fe1 'src'
New-Item -ItemType Directory -Path (Join-Path $src1 'auth') -Force | Out-Null
Copy-Item (Join-Path $Tpl 'MinimalEntry.jsx') (Join-Path $src1 'auth\Entry.jsx') -Force
Copy-Item (Join-Path $Mods '1-register\stub.jsx') (Join-Path $src1 'auth\RegisterForm.jsx') -Force
Fix-ModuleFile (Join-Path $src1 'auth\RegisterForm.jsx') @{ "from '../api/axios'" = "from '../api/axios'"; 'RegisterPage' = 'RegisterForm' }
Write-App (Join-Path $src1 'auth\Entry.jsx') @'
import React from 'react';
import { Navigate } from 'react-router-dom';
const Entry = () => <Navigate to="/register" replace />;
export default Entry;
'@
Write-App (Join-Path $src1 'App.jsx') @'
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
'@

# --- V2: only Login ---
$fe2 = Join-Path $Out 'v2\frontend'
Copy-BaseFrontend $fe2
$src2 = Join-Path $fe2 'src'
New-Item -ItemType Directory -Path (Join-Path $src2 'features\auth') -Force | Out-Null
Copy-Item (Join-Path $Mods '2-login\stub.jsx') (Join-Path $src2 'features\auth\LoginForm.jsx') -Force
Fix-ModuleFile (Join-Path $src2 'features\auth\LoginForm.jsx') @{
    "from '../api/axios'" = "from '../../api/axios'"
    'LoginPage' = 'LoginForm'
    "navigate('/cabinet')" = "navigate('/')"
    "navigate('/admin')" = "navigate('/')"
}
Write-App (Join-Path $src2 'features\auth\Entry.jsx') @'
import React from 'react';
import { Navigate } from 'react-router-dom';
const Entry = () => <Navigate to="/login" replace />;
export default Entry;
'@
Write-App (Join-Path $src2 'App.jsx') @'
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
'@

# --- V3: only Cabinet ---
$fe3 = Join-Path $Out 'v3\frontend'
Copy-BaseFrontend $fe3
$src3 = Join-Path $fe3 'src'
New-Item -ItemType Directory -Path (Join-Path $src3 'cabinet'), (Join-Path $src3 'layout'), (Join-Path $src3 'dev') -Force | Out-Null
Copy-Item (Join-Path $BaseFe 'src\components\Header.jsx') (Join-Path $src3 'layout\AppHeader.jsx') -Force
Copy-Item (Join-Path $BaseFe 'src\components\Footer.jsx') (Join-Path $src3 'layout\AppFooter.jsx') -Force
Copy-Item (Join-Path $BaseFe 'src\components\Slider.jsx') (Join-Path $src3 'layout\Slider.jsx') -Force
Copy-Item (Join-Path $Tpl 'QuickLogin.jsx') (Join-Path $src3 'dev\QuickLogin.jsx') -Force
Copy-Item (Join-Path $Mods '3-cabinet\stub.jsx') (Join-Path $src3 'cabinet\CabinetScreen.jsx') -Force
Fix-ModuleFile (Join-Path $src3 'cabinet\CabinetScreen.jsx') @{
    "from '../components/Header'" = "from '../layout/AppHeader'"
    "from '../components/Footer'" = "from '../layout/AppFooter'"
    "from '../components/Slider'" = "from '../layout/Slider'"
    'CabinetPage' = 'CabinetScreen'
}
(Get-Content (Join-Path $src3 'cabinet\CabinetScreen.jsx') -Raw) -replace '<Link to="/booking"[^>]*>[\s\S]*?</Link>', '' | Set-Content (Join-Path $src3 'cabinet\CabinetScreen.jsx') -Encoding UTF8
Write-App (Join-Path $src3 'cabinet\Entry.jsx') @'
import React from 'react';
import { Link } from 'react-router-dom';

const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>Личный кабинет</h2>
      <p style={{ margin: '16px 0', fontSize: 14, color: 'var(--muted)' }}>
        Для теста нужен вход. Admin26 / Demo20 или свой пользователь.
      </p>
      <Link to="/dev-login" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px', marginRight: 8 }}>Войти</Link>
      <Link to="/cabinet" className="btn-secondary" style={{ display: 'inline-block' }}>Кабинет</Link>
    </div>
  </div>
);
export default Entry;
'@
Write-App (Join-Path $src3 'App.jsx') @'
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
'@

# --- V4: only Booking ---
$fe4 = Join-Path $Out 'v4\frontend'
Copy-BaseFrontend $fe4
$src4 = Join-Path $fe4 'src'
New-Item -ItemType Directory -Path (Join-Path $src4 'views\booking'), (Join-Path $src4 'shared'), (Join-Path $src4 'dev') -Force | Out-Null
Copy-Item (Join-Path $BaseFe 'src\components\Header.jsx') (Join-Path $src4 'shared\Header.jsx') -Force
Copy-Item (Join-Path $BaseFe 'src\components\Footer.jsx') (Join-Path $src4 'shared\Footer.jsx') -Force
Copy-Item (Join-Path $Tpl 'QuickLogin.jsx') (Join-Path $src4 'dev\QuickLogin.jsx') -Force
Copy-Item (Join-Path $Mods '4-booking\stub.jsx') (Join-Path $src4 'views\booking\CreateBooking.jsx') -Force
Fix-ModuleFile (Join-Path $src4 'views\booking\CreateBooking.jsx') @{
    "from '../components/Header'" = "from '../../shared/Header'"
    "from '../components/Footer'" = "from '../../shared/Footer'"
    'BookingPage' = 'CreateBooking'
}
Write-App (Join-Path $src4 'views\booking\Entry.jsx') @'
import React from 'react';
import { Link } from 'react-router-dom';
const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>Оформление заявки</h2>
      <Link to="/dev-login" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 24px', marginRight: 8 }}>Войти</Link>
      <Link to="/booking" className="btn-secondary" style={{ display: 'inline-block' }}>Заявка</Link>
    </div>
  </div>
);
export default Entry;
'@
Write-App (Join-Path $src4 'App.jsx') @'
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
'@

# --- V5: only Admin ---
$fe5 = Join-Path $Out 'v5\frontend'
Copy-BaseFrontend $fe5
$src5 = Join-Path $fe5 'src'
New-Item -ItemType Directory -Path (Join-Path $src5 'admin') -Force | Out-Null
Copy-Item (Join-Path $Mods '5-admin\stub.jsx') (Join-Path $src5 'admin\Dashboard.jsx') -Force
Fix-ModuleFile (Join-Path $src5 'admin\Dashboard.jsx') @{ 'AdminPage' = 'Dashboard' }
Write-App (Join-Path $src5 'admin\Entry.jsx') @'
import React from 'react';
import { Link } from 'react-router-dom';
const Entry = () => (
  <div className="auth-page">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>Панель администратора</h2>
      <p style={{ margin: '16px 0', fontSize: 14, color: 'var(--muted)' }}>Admin26 / Demo20</p>
      <Link to="/admin" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 28px' }}>Открыть админку</Link>
    </div>
  </div>
);
export default Entry;
'@
Write-App (Join-Path $src5 'App.jsx') @'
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
'@

Write-Host 'Variant frontends assembled (one module each)' -ForegroundColor Green
