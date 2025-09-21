'use client'
import styles from "./VerifyModal.module.css";
import Modal from "./Modal";
import api from "../../../../lib/axios";
import { useState } from "react";
import OtpInput from 'react-otp-input';

interface VerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

function VerifyModal({ isOpen, onClose, onSuccess }: VerifyModalProps) {
  const [otp, setOtp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleVerify = async () => {
    try {
      setErrorMessage("");
      setLoading(true);

      const response = await api.post("accounts/verify/", { code: otp });
      console.log("Verify success:", response.data);

      onSuccess ? onSuccess() : onClose();
    } catch (error: any) {
      const msg = error.response?.data?.detail || "کد وارد شده نادرست است";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src="175826.svg" className={styles.verifyModalLogo} />

      <h2 className={styles.verifyModalTitle}>کد تایید ارسال شد</h2>

      <span className={styles.verifyModalInfo}>
        لطفا کد تایید ارسال شده در ترمینال را وارد کنید
      </span>

      <div className={styles.otpContainer}>
        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={4}
          inputStyle={styles.verifyModalInput}
          containerStyle={styles.otpWrapper}
          renderSeparator={<span></span>}
          renderInput={(props) => (
            <input {...props} className={styles.verifyModalInput} />
          )}
        />
      </div>

      {errorMessage && (
        <p className={styles.verifyError}>{errorMessage}</p>
      )}

      <button
        onClick={handleVerify}
        disabled={loading || otp.length < 4}
        className={`${styles.verifyModalBtn} ${
          (loading || otp.length < 4) ? styles.disabledBtn : ""
        }`}
      >
        {loading ? "در حال بررسی..." : "تایید"}
      </button>
    </Modal>
  );
}

export default VerifyModal;
