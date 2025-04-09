import * as RadioGroup from "@radix-ui/react-radio-group";
import styles from "./radio-button-group.module.css";

export const RadioButtonGroup = (
  props: RadioGroup.RadioGroupProps & { title: string }
) => {
  const { children, className, title, ...rest } = props;
  return (
    <div className={styles.Wrapper}>
      <span className={styles.Title}>{title}</span>
      <RadioGroup.Root {...rest} className={styles.RadioGroupRoot}>
        {children}
      </RadioGroup.Root>
    </div>
  );
};

export default RadioButtonGroup;
