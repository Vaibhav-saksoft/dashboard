import React, { useEffect, Suspense } from "react";
import Login from "@dovetail/login";

export default function LoginWrapper() {
  useEffect(() => {
    const handleLogin = (event) => {
      const { token, user } = event.detail;
      localStorage.setItem("auth_token", token);
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "/dashboard";
    };

    window.addEventListener("user-logged-in", handleLogin);
    return () => window.removeEventListener("user-logged-in", handleLogin);
  }, []);

  return (
    <Suspense fallback={<div>Loading Login...</div>}>
      <Login />
    </Suspense>
  );
}
