"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useTheme } from "next-themes";

export default function Home() {
  // const { setTheme } = useTheme();
  return (
    <div className={styles.page}>
      <h1>this is a h1</h1>
    </div>
  );
}
