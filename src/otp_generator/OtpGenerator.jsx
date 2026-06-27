import { useState, useEffect } from "react";
import "./styles.css";

export const OTPGenerator = () => {
  // State untuk menyimpan 6 digit angka OTP
  const [generatedOtp, setGeneratedOtp] = useState("");
  // State untuk timer, mulai dari null sesuai syarat awal kosong
  const [timer, setTimer] = useState(null);

  // Fungsi untuk membuat 6 digit angka acak saat tombol diklik
  const handleGenerateOtp = () => {
    // Math.random() dikali 900000 + 100000 menjamin hasilnya SELALU 6 digit (100000 - 999999)
    const randomOtp = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(randomOtp.toString());

    // Mulai hitung mundur dari 5 detik sesuai instruksi FCC
    setTimer(5);
  };

  // useEffect untuk mengendalikan hitung mundur timer
  useEffect(() => {
    // JIKA timer belum dinyalakan (null) atau SUDAH menyentuh angka 0, STOP jalannya efek!
    // Ini memenuhi syarat "stops automatically once it reaches 0"
    if (timer === null || timer === 0) return;

    // Jalankan interval untuk mengurangi timer setiap 1 detik (1000ms)
    const countdown = setInterval(() => {
      setTimer((prevTime) => prevTime - 1);
    }, 1000);

    // Fungsi pembersih (cleanup) untuk menghancurkan interval lama
    return () => clearInterval(countdown);
  }, [timer]); // Efek ini akan terus mengecek setiap kali nilai 'timer' berkurang

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {generatedOtp ? generatedOtp : "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="polite">
        {timer === null
          ? ""
          : timer > 0
            ? `Expires in: ${timer} seconds`
            : "OTP expired. Click the button to generate a new OTP."}
      </p>
      <button
        id="generate-otp-button"
        disabled={timer !== null && timer > 0}
        onClick={handleGenerateOtp}
      >
        Generate OTP
      </button>
    </div>
  );
};

export default OTPGenerator;
