import Link from "next/link";
import { useRouter } from "next/router";
import { FormEvent, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      console.log("LOGIN RESPONSE:", data);

      if (response.ok) {
        if (data.access) {
          localStorage.setItem("access_token", data.access);
        }

        if (data.refresh) {
          localStorage.setItem("refresh_token", data.refresh);
        }

        router.push("/");
      } else {
        setError(
          data.detail ||
            data.error ||
            "Невалиден имейл или парола"
        );
      }
    } catch (err) {
      console.error(err);
      setError("Грешка при връзка със сървъра");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "20px",
        }}
      >
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <h1
              style={{
                fontWeight: "700",
                fontSize: "2.2rem",
              }}
            >
              CurtainCall
            </h1>

            <p className="text-muted mt-2">
              Влезте в профила си
            </p>
          </div>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">
                Имейл   <></> 
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Парола <></>
              </label>

              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-dark btn-lg w-100"
              disabled={loading}
              style={{
                borderRadius: "12px",
                fontWeight: "600",
              }}
            >
              {loading ? "Влизане..." : "Вход"}
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="text-muted">
              Нямате акаунт?
            </span>

            <Link
              href="/register"
              className="ms-2 text-decoration-none fw-bold"
            >
              Регистрация
            </Link>
          </div>

          <div className="text-center mt-3">
            <Link
              href="/"
              className="text-muted text-decoration-none"
            >
              ← Обратно към началната страница
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}