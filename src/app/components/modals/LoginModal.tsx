'use client'
import styles from "./LoginModal.module.css";
import Modal from "./Modal";
import api from "../../../../lib/axios";
import { useState } from "react";
import Cookies from 'js-cookie';
import axios from "axios";
import { userSlice } from "../../../../lib/slices/userSlice";
import { useSelector, useDispatch } from "react-redux";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

function LoginModal({ isOpen, onClose, onSwitchToRegister}: LoginModalProps) {
  const [phone, setPhone] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  // const [login, setLogin] = useState<boolean>(false)
  const dispatch = useDispatch()

  const handleLogin = async () => {
    setErrorMessage('');
    if (!phone || !password) {
      setErrorMessage("لطفاً شماره و گذرواژه را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/accounts/login/", { phone, password });
      console.log("this is response")
      
      if (response.data){
        if (response.data?.token) {
           Cookies.set("token", response.data.token, { expires: 7 });
           console.log('My Cookies login=>',Cookies.get("token"))
        if(response.data.user){
          console.log(response.data.user)
          dispatch(userSlice.actions.loginSuccess(response.data.user))
        }
      }
        onClose();
      } else {
        setErrorMessage(response.data?.error || "شماره یا گذرواژه اشتباه است.");
      }

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(error.response?.data || error.message);
        setErrorMessage(error.response?.data?.detail || "خطا در ورود. لطفاً دوباره تلاش کنید.");
      } else {
        console.error(error);
        setErrorMessage("خطای غیرمنتظره‌ای رخ داد.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src="175826.svg" className={styles.loginModalLogo} />
      <h2 className={styles.loginModdalTitle}>ورود یا ثبت‌نام در جاباما</h2>
      <span className={styles.loginModdalInfo}>
        برای ورود به جاباما شماره همراه و گذرواژه خود را وارد کنید.
      </span>

      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        type="tel"
        placeholder="شماره همراه"
        className={styles.loginModalPhoneInput}
      />

      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="گذرواژه"
        className={styles.loginModalPasswordInput}
      />

      {errorMessage && (
        <div className={styles.loginError}>{errorMessage}</div>
      )}

      <span className={styles.loginModdalInfo}>
        ورود و ثبت‌نام در جاباما به منزله‌ پذیرفتن{" "}
        <a href="#">قوانین و مقررات</a> و <a href="#">قوانین حریم خصوصی</a>{" "}
        می‌باشد.
      </span>

      <div className={styles.loginOrRegiserContainer}>
        <button onClick={handleLogin} className={styles.loginModdalBtn}>
          {loading ? "در حال ورود..." : "ورود"}
        </button>
        <button
          onClick={onSwitchToRegister}
          className={styles.registerModdalBtn}
        >
          ثبت نام
        </button>
      </div>
    </Modal>
  );
}

export default LoginModal;
