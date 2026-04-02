
import styles from './Button.module.css';

const Button = ({ 
  label, 
  variant = "primary", 
  icon, 
  onClick, 
  type = "button",
  className = "",
  style = {}
}) => {
  const buttonClass = `${styles.btn} ${styles[variant]} ${className}`.trim();

  return (
    <button type={type} className={buttonClass} style={style} onClick={onClick}>
      {icon && <span className={styles.icon}>{icon}</span>}
      {label}
    </button>
  );
};

export default Button;
