import { Link } from "react-router-dom";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside>
      <div className={styles.sb}>
        <Link className={styles.Home} to="/">Home</Link>
        <Link className={styles.Home} to="/about">About Me</Link>
        <Link className={styles.Home} to="/projects">Project</Link>
        <Link className={styles.Home} to="/contact">Contact Me</Link>
      </div>
    </aside>
  );
}
