import * as CheckboxComponent from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import style from "./checkbox.module.css";

const Checkbox = ({
  label,
  id,
  ...rest
}: CheckboxComponent.CheckboxProps & { label: string }) => {
  return (
    <div className={style.Wrapper}>
      <CheckboxComponent.Root className={style.CheckboxRoot} {...rest} id={id}>
        <CheckboxComponent.Indicator className={style.CheckboxIndicator}>
          <CheckIcon />
        </CheckboxComponent.Indicator>
      </CheckboxComponent.Root>
      <label className={style.Label} htmlFor={id}>
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
