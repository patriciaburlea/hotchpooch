import { ComponentProps } from "react";
import style from "./checkbox-group.module.css";

export const CheckboxGroup = ({
  label,
  children,
  ...rest
}: ComponentProps<"div"> & { label: string }) => {
  return (
    <div className={style.Wrapper}>
      <span className={style.Label}>{label}</span>
      <div className={style.ChildrenWrapper}>{children}</div>
    </div>
  );
};

export default CheckboxGroup;
