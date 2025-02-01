import { ToastProps } from "@radix-ui/react-toast";
import * as ToastPrimitive from "@radix-ui/react-toast";
import styles from "./toast.module.css";
import {
  CheckCircledIcon,
  Cross2Icon,
  CrossCircledIcon,
  InfoCircledIcon,
} from "@radix-ui/react-icons";

type ToastType = "success" | "error" | "info";

export const Toast = ({
  title,
  content,
  children,
  level,
  ...props
}: ToastProps & { level?: ToastType }) => {
  const renderToastIcon = () => {
    return level === "success" ? (
      <CheckCircledIcon
        width={30}
        height={30}
        className={`${styles.ToastIcon} ${styles.SuccessIcon}`}
      />
    ) : level === "error" ? (
      <CrossCircledIcon
        width={30}
        height={30}
        className={`${styles.ToastIcon} ${styles.ErrorIcon}`}
      />
    ) : (
      <InfoCircledIcon
        width={30}
        height={30}
        className={`${styles.ToastIcon} ${styles.InfoIcon}`}
      />
    );
  };

  return (
    <ToastPrimitive.Root {...props} className={styles.ToastRoot}>
      {renderToastIcon()}
      {title && (
        <ToastPrimitive.Title className={styles.ToastTitle}>
          {title}
        </ToastPrimitive.Title>
      )}
      <ToastPrimitive.Description className={styles.ToastDescription}>
        {content}
      </ToastPrimitive.Description>
      <ToastPrimitive.Close aria-label="Close" className={styles.CloseButton}>
        <span aria-hidden>
          <Cross2Icon />
        </span>
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
};
