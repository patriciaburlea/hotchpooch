"use client";
import React from "react";
import styles from "./contact-us.module.css";
import { Button, Input, TextArea } from "../shared-components";
import { ContactFormData } from "./types";

const Contact = () => {
  const logSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent the form from submitting the traditional way

    const formData = new FormData(e.currentTarget); // Gather form data
    const data = Object.fromEntries(formData.entries()) as ContactFormData; // Convert form data to an object

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();
    if (responseData.success) {
      console.warn("Success", responseData);
    }
  };
  // const logSubmitOnAction = (e: any) => {
  //   const query = e.get("name");
  //   console.warn("action", query);
  //action={(e) => logSubmitOnAction(e)}
  // };

  return (
    <div className={styles.Wrapper}>
      <h1>Scrie-ne!</h1>

      <form className={styles.FormWrapper} onSubmit={(e) => logSubmit(e)}>
        <span className={styles.InputsWrapper}>
          <Input
            className={styles.InputName}
            name="name"
            id="name"
            label="Numele tau si al blanosului"
          />
          <Input
            className={styles.InputEmail}
            id="email"
            name="email"
            label="Email"
          />
          <TextArea
            className={styles.InputText}
            id="text"
            name="text"
            label="Labuta pe tastatura!"
            rows={6}
          />
        </span>
        <Button type="submit">Trimite</Button>
      </form>
    </div>
  );
};

export default Contact;
