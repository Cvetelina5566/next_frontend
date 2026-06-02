import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export default function NewPlayPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");
  const [availableTickets, setAvailableTickets] = useState(""); 

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const isPr = localStorage.getItem("is_pr");
    if (isPr !== "true") {
      router.push("/"); 
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const token = "f79623f0384cf177592303aa60963319e2790270"

    const playData = {
      title: title,
      description: description,
      date: date,
      price: parseFloat(price),
      available_tickets: parseInt(availableTickets), 
    };

    try {
      const response = await fetch(`${API_URL}/api/plays/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(playData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Грешка при създаването на представлението.");
      }

      setSuccess(true);

      setTimeout(() => {
        router.push("/");
      }, 2000);

    } catch (err: any) {
      setError(err.message || "Нещо се обърка. Проверете връзката с бекенда.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px", fontFamily: "sans-serif" }}>
      
      <Link href="/">
        <span style={{ color: "#3b82f6", cursor: "pointer", display: "inline-block", marginBottom: "20px" }}>
          ⬅️ Назад към началото
        </span>
      </Link>

      <div style={{ border: "1px solid #e5e7eb", borderRadius: "8px", padding: "30px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "20px", color: "#1f2937" }}>
          🎭 Добавяне на ново представление
        </h2>

        {error && <div style={{ backgroundColor: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "6px", marginBottom: "20px", fontWeight: "500" }}>⚠️ {error}</div>}
        {success && <div style={{ backgroundColor: "#dcfce7", color: "#16a34a", padding: "12px", borderRadius: "6px", marginBottom: "20px", fontWeight: "500" }}>🎉 Представлението беше създадено успешно! Пренасочване...</div>}

        <form onSubmit={handleSubmit}>
          
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>Заглавие на пиесата:</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db" }} placeholder="напр. Хамлет" />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>Описание / Синопсис:</label>
            <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={4} style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db", resize: "vertical" }} placeholder="Кратко резюме на постановката..." />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>Дата и час на провеждане:</label>
            <input type="datetime-local" required value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db" }} />
          </div>


          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "25px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>Цена на билет (лв):</label>
              <input type="number" step="0.01" min="0" required value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db" }} placeholder="20.00" />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>Общ брой места (капацитет):</label>
              <input type="number" min="1" required value={availableTickets} onChange={(e) => setAvailableTickets(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #d1d5db" }} placeholder="150" />
            </div>
          </div>


          <button type="submit" disabled={loading} style={{ width: "100%", backgroundColor: loading ? "#9ca3af" : "#2563eb", color: "white", padding: "12px", border: "none", borderRadius: "6px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "1rem" }}>
            {loading ? "Записване..." : "🚀 Публикувай представлението"}
          </button>

        </form>
      </div>
    </div>
  );
}