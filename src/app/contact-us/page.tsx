"use client";
import React, { useState } from "react";
import styles from "./contact-us.module.css";
import { Button, Input, TextArea } from "../shared-components";
import { ContactFormData } from "./types";
import LoadingSpinner from "../shared-components/loading/LoadingSpinner";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const logSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent the form from submitting the traditional way
    setIsLoading(true);

    const formData = new FormData(e.currentTarget); // Gather form data
    const data = Object.fromEntries(formData.entries()) as ContactFormData; // Convert form data to an object

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();
    if (responseData.success) {
      setStatus("S-a trimis!");
      setEmail("");
      setName("");
      setText("");
    }
    setStatus("Of, ceva nu a mers :(.");
    setIsLoading(false);
  };

  return (
    <div className={styles.Wrapper}>
      <h1>Scrie-ne!</h1>

      <form className={styles.FormWrapper} onSubmit={(e) => logSubmit(e)}>
        <span className={styles.InputsWrapper}>
          <Input
            className={styles.InputName}
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            label="Numele tau si al blanosului"
            required
          />
          <Input
            className={styles.InputEmail}
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            label="Email"
          />
          <TextArea
            className={styles.InputText}
            id="text"
            name="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            label="Labuta pe tastatura!"
            rows={6}
          />
        </span>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <LoadingSpinner /> : "Trimite"}
        </Button>
      </form>
    </div>
  );
};

export default Contact;
