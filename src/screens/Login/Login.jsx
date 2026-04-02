import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "../../components/Layout/AuthLayout";
import Button from "../../components/Button/Button";
import { login as loginApi } from "../../services/api";
import "./Login.css";

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e, credentials = null) => {
    if (e) e.preventDefault();
    setError("");
    setLoading(true);
    
    const loginData = credentials || { email, password };
    
    try {
      const response = await loginApi(loginData);
      if (response.status === 'success') {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        router.push("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    const guestCredentials = {
      email: "admin@demo.com",
      password: "password123"
    };
    setEmail(guestCredentials.email);
    setPassword(guestCredentials.password);
    handleLogin(null, guestCredentials);
  };

  return (
    <AuthLayout
      title="Masuk"
      subtitle="Selamat datang kembali!"
      backgroundImage="/layout_login.jpg"
    >
      <form className="flex flex-col gap-6 w-full" onSubmit={handleLogin} autoComplete="off">
        {error && <p className="text-red-500 text-sm">{error}</p>}
        
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-[6px]">
            <label>Username</label>
            <input 
              type="text" 
              placeholder="Masukkan username" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
              className="w-full h-[50px] rounded-[24px] px-5 bg-transparent border border-[#3A3A3A] text-white outline-none focus:border-[#555]"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label>Kata Sandi</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full h-[50px] rounded-[24px] px-5 pr-[50px] bg-transparent border border-[#3A3A3A] text-white outline-none focus:border-[#555]"
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img src="/mata.png" alt="Toggle password" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-sm text-white">
          <span>
            <span style={{ color: "#a5a5a5ff" }}>Belum punya akun? </span>
            <span 
              onClick={() => router.push("/register")} 
              style={{ cursor: 'pointer', color: 'white', fontWeight: 'bold' }}
            >
                Daftar
            </span>
          </span>
          <span style={{ cursor: 'pointer', color: 'white' }}>Lupa kata sandi?</span>
        </div>

        <div className="flex flex-col gap-4">
          <Button 
            label={loading ? "Memproses..." : "Masuk"} 
            variant="primary" 
            type="submit" 
            disabled={loading} 
            className="h-[50px] rounded-[24px] w-full px-5 text-[16px]"
          />
          
          <p className="text-center text-[#888] text-sm m-0 p-0">Atau</p>
          
          <Button
            label="Masuk dengan Google"
            variant="google"
            onClick={() => alert('Fitur Google Login segera hadir!')}
            icon={<img src="/google.png" alt="Google" style={{ width: '20px' }} />}
            type="button"
            className="h-[50px] rounded-[24px] w-full px-5 text-[16px]"
          />

          <p className="text-center text-sm text-white">
            <span style={{ color: '#a5a5a5' }}>Masuk sebagai </span>
            <b onClick={handleGuestLogin} style={{ cursor: 'pointer', color: 'white', fontWeight: 'bold' }}>tamu</b>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Login;
