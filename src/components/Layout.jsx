import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UploadCloud, 
  ShieldAlert, 
  LineChart, 
  Lightbulb, 
  FileText, 
  Globe 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'File Upload', path: '/upload', icon: <UploadCloud size={20} /> },
    { name: 'Risk Intelligence', path: '/risk', icon: <ShieldAlert size={20} /> },
    { name: 'Credit Exposure', path: '/credit', icon: <LineChart size={20} /> },
    { name: 'Primary Insight', path: '/insight', icon: <Lightbulb size={20} /> },
    { name: 'CAM Generator', path: '/cam', icon: <FileText size={20} /> },
    { name: 'Indian Context', path: '/context', icon: <Globe size={20} /> },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logoContainer}>
        <h1 style={styles.logoText}>Intelli<span style={styles.cyanText}>Credit</span></h1>
        <p style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>AI Corporate Credit Analyst</p>
      </div>

      <nav style={styles.nav}>
        {navItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path} 
            style={({ isActive }) => ({
              ...styles.navItem,
              ...(isActive ? styles.navItemActive : {})
            })}
          >
            <span style={{color: 'var(--accent-cyan)'}}>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div style={styles.userProfile}>
        <div style={styles.avatar}>A</div>
        <div>
          <p style={{fontSize: '0.875rem', fontWeight: 500}}>Analyst User</p>
          <p style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Indian Markets</p>
        </div>
      </div>
    </aside>
  );
};

const Layout = () => {
  return (
    <div style={styles.container}>
      <Sidebar />
      <main style={styles.main}>
        <div style={styles.header}>
          <h2>Intelli-Credit Terminal</h2>
          <div style={styles.headerRight}>
            <span style={styles.statusBadge}>System Online</span>
          </div>
        </div>
        <div style={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
  },
  sidebar: {
    width: '260px',
    backgroundColor: 'var(--bg-card)',
    borderRight: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'column',
  },
  logoContainer: {
    padding: '2rem 1.5rem',
    borderBottom: '1px solid var(--border-color)',
  },
  logoText: {
    fontSize: '1.5rem',
    margin: 0,
    letterSpacing: '-0.5px'
  },
  cyanText: {
    color: 'var(--accent-cyan)',
  },
  nav: {
    flex: 1,
    padding: '1.5rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    color: 'var(--text-secondary)',
    transition: 'all 0.2s',
    fontWeight: 500,
  },
  navItemActive: {
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    color: 'var(--text-primary)',
    boxShadow: 'inset 3px 0 0 var(--accent-cyan)',
  },
  userProfile: {
    padding: '1.5rem',
    borderTop: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '18px',
    backgroundColor: 'var(--accent-cyan)',
    color: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    height: '70px',
    borderBottom: '1px solid var(--border-color)',
    padding: '0 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'var(--bg-dark)',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  statusBadge: {
    fontSize: '0.75rem',
    padding: '0.25rem 0.75rem',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    color: 'var(--status-safe)',
    borderRadius: '999px',
    border: '1px solid rgba(34, 197, 94, 0.2)',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: '2rem',
    backgroundColor: 'var(--bg-dark)',
  }
};

export default Layout;
