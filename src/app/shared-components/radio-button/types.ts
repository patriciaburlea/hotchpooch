import { ComponentProps } from "react";

export type RadioButtonProps = ComponentProps<"input"> & {
  label: string;
};

export type RadioButtonGroupProps = ComponentProps<"div"> & {
  title: string;
};
