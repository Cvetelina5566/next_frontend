import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";


interface Play {
  id: number;
  title: string;
  description: string;
  theater_name?: string; 
  date: string;
  price: number;
  available_tickets?: number;
}

export default function PlayDetailPage() {
  const router = useRouter();

  const { id } = router.query; 

  const [play, setPlay] = useState<Play | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    if (!id) return; 

    const fetchPlayDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/api/plays/${id}/`);
        
        if (!response.ok) {
          throw new Error("Не успяхме да намерим информация за тази постановка.");
        }
        
        const data = await response.json();
        setPlay(data);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Грешка при връзка със сървъра.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlayDetails();
  }, [id]); 

  if (loading) {
    return <div style={{ padding: "50px", textAlign: "center", fontSize: "1.2rem" }}>Зареждане на постановката...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <p style={{ color: "red", fontSize: "1.2rem" }}>❌ {error}</p>
        <Link href="/">
          <button style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}>Върни се в началото</button>
        </Link>
      </div>
    );
  }


  if (!play) return <div style={{ padding: "50px", textAlign: "center" }}>Постановката не съществува.</div>;

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px", fontFamily: "sans-serif" }}>
      
      
      <Link href="/">
        <span style={{ color: "#3b82f6", cursor: "pointer", display: "inline-block", marginBottom: "20px" }}>
          ⬅️ Назад към програмата
        </span>
      </Link>

      <div style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "30px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }}>
        
        
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "10px", color: "#111827" }}>
          {play.title}
        </h1>

       
        <p style={{ fontSize: "1.2rem", color: "#4b5563", fontStyle: "italic", marginBottom: "20px" }}>
          🎭 Театър: {play.theater_name || "Основна сцена"}
        </p>

        <hr style={{ border: "0", borderTop: "1px solid #e5e7eb", marginBottom: "20px" }} />

        
        <h2 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "10px" }}>За постановката:</h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#374151", marginBottom: "30px" }}>
          {play.description || "Няма предоставено описание за това представление."}
        </p>

       
        <div style={{ backgroundColor: "#f9fafb", padding: "20px", borderRadius: "8px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div>
            <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>Дата и час</p>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
              {new Date(play.date).toLocaleString("bg-BG", { dateStyle: "long", timeStyle: "short" })}
            </p>
          </div>

          <div>
            <p style={{ color: "#6b7280", fontSize: "0.9rem"}}>Цена на билет</p>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#059669" }}>
              {play.price} лв.
            </p>
          </div>
        </div>

  
        <div style={{ marginTop: "30px", textAlign: "right" }}>
          <button style={{ backgroundColor: "#22c55e", color: "white", padding: "14px 28px", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "1.1rem" }}>
            🎟️ Купи билет
          </button>
        </div>

      </div>
    </div>
  );
}