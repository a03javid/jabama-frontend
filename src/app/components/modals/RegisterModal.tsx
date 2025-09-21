'use client'
import styles from "./RegisterModal.module.css";
import Modal from "./Modal";
import api from "../../../../lib/axios";
import { useState } from "react";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin?: () => void;
  onSwitchToVerify?: () => void;
}

function RegisterModal({ isOpen, onClose, onSwitchToLogin, onSwitchToVerify }: RegisterModalProps) {
  const [phone, setPhone] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [password2, setPassword2] = useState<string>('');

  const handleRegister = async () => {
    try {
      const response = await api.post("accounts/register/", {
        phone,
        password,
        password2,
      });

      console.log("Register success:", response.data);
      if (onSwitchToVerify) {
        onSwitchToVerify();
      } else {
        onClose();
      }
    } catch (error: any) {
      console.error("Register failed:", error.response?.data || error.message);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src="175826.svg" className={styles.registerModalLogo} />

      <h2 className={styles.registerModalTitle}>ثبت‌نام در جاباما</h2>

      <span className={styles.registerModalInfo}>
        برای ثبت نام در جاباما شماره همراه و گذرواژه خود را وارد کنید.
      </span>

      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        type="tel"
        placeholder="شماره همراه"
        className={styles.registerModalPhoneInput}
      />

      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="گذرواژه"
        className={styles.registerModalPasswordInput}
      />

      <input
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        type="password"
        placeholder="تایید گذرواژه"
        className={styles.registerModalPasswordInput}
      />

      <span className={styles.registerModalInfo}>
        ورود و ثبت‌نام در جاباما به منزله‌ پذیرفتن{" "}
        <a href="#">قوانین و مقررات</a> و <a href="#">قوانین حریم خصوصی</a>{" "}
        می‌باشد.
      </span>

      <div className={styles.registerModalContainer}>
        <button
          onClick={handleRegister}
          className={styles.registerModalBtn}
        >
          ارسال کد تایید
        </button>

        {onSwitchToLogin && (
          <button
            onClick={onSwitchToLogin}
            className={styles.switchToLoginBtn}
          >
            ورود
          </button>
        )}
      </div>
    </Modal>
  );
}

export default RegisterModal;
