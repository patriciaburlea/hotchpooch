import { ComponentProps } from "react";

export type InputProps = ComponentProps<"input"> & {
  label?: string;
};

export type TextareaProps = ComponentProps<"textarea"> & {
  label?: string;
};
