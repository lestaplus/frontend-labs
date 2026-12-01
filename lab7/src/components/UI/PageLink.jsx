import { Link } from 'react-router-dom';
import styles from './PageLink.module.css';

export default function PageLink({ to, children, onClick }) {
  return (
    <Link className={styles.pageLink} to={to} onClick={onClick}>
      {children}
    </Link>
  );
}
