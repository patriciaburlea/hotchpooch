"use client";
import React from "react";
import styles from "./contact-us.module.css";
import { Button, Input, TextArea } from "../shared-components";

const Contact = () => {
  // const logSubmit = (e: any) => {
  //   console.warn("submit", e);
  // };

  const logSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent the form from submitting the traditional way

    const formData = new FormData(e.currentTarget); // Gather form data
    const data = Object.fromEntries(formData.entries()); // Convert form data to an object

    console.warn("Form data:", data);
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
            label="Name"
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
