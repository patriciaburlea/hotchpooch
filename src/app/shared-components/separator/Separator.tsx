import { SeparatorProps } from "@radix-ui/react-separator";
import * as Separator from "@radix-ui/react-separator";
import style from "./separator.module.css";

export const SeparatorLine = ({ className, ...props }: SeparatorProps) => {
  return (
    <Separator.Root {...props} className={`${style.Separator} ${className}`} />
  );
};
