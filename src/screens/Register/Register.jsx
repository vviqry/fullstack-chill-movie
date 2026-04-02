import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "../../components/Layout/AuthLayout.jsx";
import Button from "../../components/Button/Button.jsx";
import { register as registerApi } from "../../services/api";
import "../Login/Login.css";

const Register = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      return setError("Konfirmasi kata sandi tidak cocok");
    }

    setLoading(true);
    try {
      const response = await registerApi({ username, password });
      if (response.status === 'success') {
        setSuccess("Registrasi berhasil! Silakan cek email kamu untuk verifikasi.");
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Gagal melakukan registrasi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Daftar"
      subtitle="Selamat datang!"
      backgroundImage="/layout_register.jpg"
    >
      <form className="flex flex-col gap-6 w-full" onSubmit={handleRegister} autoComplete="off">
        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && <p className="text-green-500 text-sm">{success}</p>}

        <div className="flex flex-col gap-5">
          {/* Username */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[13px] font-medium text-white">Username</label>
            <input 
              type="text" 
              placeholder="Masukkan username" 
              className="w-full h-[50px] rounded-[24px] px-5 bg-transparent border border-[#3A3A3A] text-white outline-none focus:border-[#555]"
              autoComplete="off"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[13px] font-medium text-white">Kata Sandi</label>
            <div className="password-wrapper w-full">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan kata sandi"
                className="w-full h-[50px] rounded-[24px] px-5 bg-transparent border border-[#3A3A3A] text-white outline-none focus:border-[#555] pr-[50px]"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img src="/mata.png" alt="Toggle password" style={{ width: '16px' }} />
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[13px] font-medium text-white">Konfirmasi Kata Sandi</label>
            <div className="password-wrapper w-full">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Masukkan kata sandi"
                className="w-full h-[50px] rounded-[24px] px-5 bg-transparent border border-[#3A3A3A] text-white outline-none focus:border-[#555] pr-[50px]"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <img src="/mata.png" alt="Toggle password" style={{ width: '16px' }} />
              </button>
            </div>
          </div>
        </div>

        <p className="text-[13px] text-white m-0">
          Sudah punya akun? <b onClick={() => router.push("/login")} className="cursor-pointer font-bold hover:underline">Masuk</b>
        </p>

        <div className="flex flex-col gap-4">
          <Button 
            label={loading ? "Mendaftar..." : "Daftar"} 
            variant="primary" 
            type="submit" 
            disabled={loading} 
            className="h-[50px] rounded-[24px] w-full px-5 text-[16px]"
          />
          
          <p className="text-center text-[#888] text-[13px] m-0">Atau</p>
          
          <Button
            label="Daftar dengan Google"
            variant="google"
            onClick={() => alert('Fitur Google Login segera hadir!')}
            icon={<img src="/google.png" alt="Google" style={{ width: '20px' }} />}
            type="button"
            className="h-[50px] rounded-[24px] w-full px-5 text-[16px]"
          />

          <p className="text-center text-[13px] text-white m-0 pt-2">
            <span style={{ color: '#a5a5a5' }}>Masuk sebagai </span>
            <b onClick={() => router.push("/")} className="cursor-pointer text-white font-bold hover:underline">tamu</b>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Register;
