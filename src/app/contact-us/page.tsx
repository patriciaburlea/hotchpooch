import React from "react";
import styles from "./contact-us.module.css";
import { Input, TextArea } from "../shared-components";

const Contact = () => {
  return (
    <div className={styles.Wrapper}>
      <h1>Contact Us</h1>
      <Input label="Name" />
      <Input label="Email" />
      <TextArea label="Message" />
    </div>
  );
};

export default Contact;
