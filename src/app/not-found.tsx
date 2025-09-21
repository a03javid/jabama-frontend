import React from "react";
import Link from "next/link";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.message}>اوه! صفحه‌ای که دنبالش هستید پیدا نشد.</p>
      <Link href="/" className={styles.button}>
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}

export default NotFound;
