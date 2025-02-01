import styles from "./input.module.css";

export const TextArea = (
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }
) => {
  const { label, id, className, ...rest } = props;
  return (
    <div className={`${styles.Wrapper} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <textarea {...rest} id={id} className={`${styles.TextArea}`} />
    </div>
  );
};
