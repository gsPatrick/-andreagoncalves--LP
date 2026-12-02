import styles from "./ActionLink.module.css";

/* Uma só ação primária na página, sempre com a mesma linguagem. */
export default function ActionLink({ href, children, tone = "accent", size = "md", external = false, className = "", ...rest }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`${styles.link} ${styles[tone]} ${styles[size]} ${className}`} {...ext} {...rest}>
      {children}
    </a>
  );
}
