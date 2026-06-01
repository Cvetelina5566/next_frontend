import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

type Performance = {
  id: number;
  title: string;
  description: string;
  theatre_name?: string;
  hall_name?: string;
  start_time?: string;
  image?: string;
};

export default function PerformanceDetailsPage() {
  const router = useRouter();
  const { index } = router.query;

  const [performance, setPerformance] = useState<Performance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!index) return;

    const fetchPerformance = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/api/theatres/${index}/`
        );

        if (!response.ok) {
          throw new Error("Грешка при зареждане");
        }

        const data = await response.json();

        setPerformance(data);
      } catch (err) {
        console.error(err);
        setError("Неуспешно зареждане на представлението");
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, [index]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "24px",
        }}
      >
        Зареждане...
      </div>
    );
  }

  if (error || !performance) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <h1>{error || "Представлението не е намерено"}</h1>

        <Link
          href="/"
          style={{
            padding: "12px 24px",
            background: "white",
            color: "#0f172a",
            borderRadius: "10px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Обратно към началната страница
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "white",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        {performance.image && (
          <img
            src={performance.image}
            alt={performance.title}
            style={{
              width: "100%",
              height: "450px",
              objectFit: "cover",
            }}
          />
        )}

        <div style={{ padding: "40px" }}>
          <Link
            href="/"
            style={{
              display: "inline-block",
              marginBottom: "20px",
              textDecoration: "none",
              color: "#475569",
              fontWeight: "600",
            }}
          >
            ← Назад
          </Link>

          <h1
            style={{
              fontSize: "3rem",
              marginBottom: "20px",
              color: "#0f172a",
            }}
          >
            {performance.title}
          </h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                background: "#f8fafc",
                padding: "20px",
                borderRadius: "16px",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#64748b",
                }}
              >
                Театър
              </h3>

              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#0f172a",
                }}
              >
                {performance.theatre_name || "Няма информация"}
              </p>
            </div>

            <div
              style={{
                background: "#f8fafc",
                padding: "20px",
                borderRadius: "16px",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#64748b",
                }}
              >
                Зала
              </h3>

              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#0f172a",
                }}
              >
                {performance.hall_name || "Няма информация"}
              </p>
            </div>

            <div
              style={{
                background: "#f8fafc",
                padding: "20px",
                borderRadius: "16px",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#64748b",
                }}
              >
                Дата
              </h3>

              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#0f172a",
                }}
              >
                {performance.start_time
                  ? new Date(
                      performance.start_time
                    ).toLocaleString("bg-BG")
                  : "Няма информация"}
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#f8fafc",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
                color: "#0f172a",
              }}
            >
              Описание
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.8",
                color: "#334155",
              }}
            >
              {performance.description || "Няма описание"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}