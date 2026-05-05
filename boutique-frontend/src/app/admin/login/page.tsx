"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "react-bootstrap";
import { ADMIN_COOKIE_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } from "@/lib/admin/constants";
import CommonButton from "@/components/common/ui/commonButton/CommonButton";
import InputField from "@/components/common/formik/inputField/InputField";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }
    if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      setError("Invalid admin credentials.");
      return;
    }
    document.cookie = `${ADMIN_COOKIE_NAME}=authenticated; path=/; max-age=86400; SameSite=Lax`;
    router.replace("/admin/dashboard");
  };

  return (
    <section className="admin_login_page">
      <Card className="admin_card admin_login_card">
        <Card.Body className="p-4">
          <div className="admin_login_brand mb-4">
            <span className="admin_login_logo">✦</span>
            <h4 className="mb-1">Admin Login</h4>
            <p className="text-secondary mb-0" style={{ fontSize: "0.875rem" }}>
              Sign in to manage boutique products and collections.
            </p>
          </div>

          <form className="admin_form" onSubmit={onSubmit}>
            <div className="mb-3">
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="admin@sararoyal.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <div className="admin_error_banner mb-3">{error}</div>}

            <CommonButton type="submit" className="admin_primary_btn w-100">
              Login
            </CommonButton>

            <p className="text-secondary text-center mt-3 mb-0 admin_login_hint">
              Demo: admin@sararoyal.com / admin123
            </p>
          </form>
        </Card.Body>
      </Card>
    </section>
  );
}
