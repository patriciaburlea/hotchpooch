"use client";
import React, { useState } from "react";
import styles from "./contact-us.module.css";
import { Button, Input, TextArea } from "../shared-components";
import { ContactFormData } from "./types";
import LoadingSpinner from "../shared-components/loading/LoadingSpinner";
import { Toast } from "../shared-components/toast/Toast";
import { form } from "motion/react-m";

const Contact = () => {
  // put al these into an object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    text: "",
  });
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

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
      setSuccess(true);
      setFormData({ name: "", email: "", text: "" });
    } else {
      setSuccess(false);
    }
    setIsLoading(false);
    setToastOpen(true);
  };

  return (
    <>
      {toastOpen && (
        <Toast
          content={success ? "Mesajul a fost trimis!" : "Ceva nu a mers :("}
          title={success ? "YAY!" : "O, nu!"}
          level={success ? "success" : "error"}
          open={toastOpen}
          onOpenChange={setToastOpen}
        />
      )}
      <div className={styles.Wrapper}>
        <h1>Scrie-ne!</h1>

        <form className={styles.FormWrapper} onSubmit={(e) => logSubmit(e)}>
          <span className={styles.InputsWrapper}>
            <Input
              className={styles.InputName}
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              id="name"
              label="Nume"
              required
            />
            <Input
              className={styles.InputEmail}
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              type="email"
              required
              label="Email"
            />
            <TextArea
              className={styles.InputText}
              id="text"
              name="text"
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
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
    </>
  );
};

export default Contact;
