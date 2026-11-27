"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("user@ptit.edu.vn");
  const [password, setPassword] = useState("user123");
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Email hoặc mật khẩu không chính xác.");
      return;
    }

    window.location.href = "/";
  }

  return (
    <main>
      <h1>Đăng nhập PTIT Found</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Mật khẩu</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Đăng nhập</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <p>Tài khoản demo: user@ptit.edu.vn / user123</p>
      <p>Tài khoản quản trị: admin@ptit.edu.vn / admin123</p>
    </main>
  );
}