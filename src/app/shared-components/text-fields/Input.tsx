"use client";

import { useState } from "react";
import styles from "./input.module.css";
import { InputProps } from "./types";

export const Input = (props: InputProps) => {
  const { label, id, className, ...rest } = props;
  const [currentValue, setCurrentValue] = useState<string>("");
  return (
    <div className={`${styles.Wrapper} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input {...rest} id={id} className={`${styles.Input}`} />
    </div>
  );
};
