import { ComponentProps } from "react";
import styles from "./button.module.css";

export const Button = (props: ComponentProps<"button">) => {
  const { className, ...rest } = props;
  return <button className={`${styles.Button} ${className}`} {...rest} />;
};
