import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return <div className="app-shell">
    <header className="topbar">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <NavLink to="/" className="brand"><span className="brand-mark">E</span> EventUni</NavLink>
        <nav className="d-flex gap-2 gap-md-4">
          <NavLink to="/" end className={({isActive}) => `nav-item-link ${isActive ? 'active' : ''}`}>Eventos</NavLink>
          <NavLink to="/participantes" className={({isActive}) => `nav-item-link ${isActive ? 'active' : ''}`}>Participantes</NavLink>
        </nav>
      </div>
    </header>
    <main className="container py-4 py-md-5"><Outlet /></main>
    <footer className="footer"><div className="container py-4">EventUni · Plataforma de gestión de eventos universitarios</div></footer>
  </div>;
}
