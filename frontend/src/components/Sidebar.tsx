import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const links = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/leave', label: 'Leave' },
  { path: '/employees', label: 'Employees' },
  { path: '/policies', label: 'Policies' },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>PeopleHub</div>
      <nav>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
