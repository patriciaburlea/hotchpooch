import styles from "./input.module.css";

export const Input = ({
  children,
  className,
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) => {
  return (
    <label>
      <span>{label}</span>
      <input className={`${className} ${styles.input}`} {...props} />
    </label>
  );
};
