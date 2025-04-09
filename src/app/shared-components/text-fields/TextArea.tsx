import styles from "./input.module.css";
import { TextareaProps } from "./types";

export const TextArea = (props: TextareaProps) => {
  const { label, id, className, ...rest } = props;
  return (
    <div className={`${styles.Wrapper} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <textarea {...rest} id={id} className={`${styles.TextArea}`} />
    </div>
  );
};
