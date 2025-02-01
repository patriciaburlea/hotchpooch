import styles from "./button.module.css";

export const Button = (
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) => {
  const { className, ...rest } = props;
  return <button className={`${styles.Button} ${className}`} {...rest} />;
};
