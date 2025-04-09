import styles from "./radio-button.module.css";
import * as RadioGroup from "@radix-ui/react-radio-group";

export const RadioButton = (
  props: RadioGroup.RadioGroupItemProps & {
    label: string;
  }
) => {
  const { label, id, className, value, ...rest } = props;
  return (
    <div className={styles.Wrapper}>
      <RadioGroup.Item
        className={styles.RadioGroupItem}
        value={value}
        {...rest}
        id={id}
      >
        <RadioGroup.Indicator className={styles.RadioGroupIndicator} />
      </RadioGroup.Item>
      <label className={styles.Label} htmlFor={id}>
        {label}
      </label>
    </div>
  );
};

export default RadioButton;
