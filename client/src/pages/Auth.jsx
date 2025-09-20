import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    avatar: ""
  });
  const { setUser, setToken } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const url = mode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : form;

      const { data } = await api.post(url, payload);

      if (mode === "login") {
        // ✅ Save JWT
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        navigate("/"); // redirect after login
      } else {
        alert("Registration successful! Please log in.");
        setMode("login");
      }
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <Header />
      <div className="flex justify-center mt-10">
        <form
          onSubmit={submit}
          className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-96"
        >
          <h2 className="text-2xl font-bold mb-4 capitalize">{mode}</h2>

          {mode === "register" && (
            <>
              <input
                name="username"
                value={form.username}
                onChange={onChange}
                placeholder="Username"
                className="border p-2 w-full mb-3"
                required
              />
              <input
                name="avatar"
                value={form.avatar}
                onChange={onChange}
                placeholder="Avatar URL (optional)"
                className="border p-2 w-full mb-3"
              />
            </>
          )}

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Email"
            className="border p-2 w-full mb-3"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="Password"
            className="border p-2 w-full mb-3"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
          >
            {mode === "login" ? "Login" : "Register"}
          </button>

          <p
            className="text-sm mt-3 text-center text-blue-500 cursor-pointer"
            onClick={() =>
              setMode(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login"
              ? "Need an account? Register"
              : "Already have an account? Login"}
          </p>
        </form>
      </div>
    </div>
  );
}
