import styles from "./input.module.css";

export const TextArea = ({
  children,
  className,
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) => {
  return (
    <label>
      <span>{label}</span>
      <textarea className={`${className} ${styles.input}`} {...props} />
    </label>
  );
};
