import SideNav from "./SideNav";
import styles from "./SideNav.module.css";

/** Puts the sidebar on the left and the page on the right. Used once, in app/layout.tsx. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <SideNav />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
