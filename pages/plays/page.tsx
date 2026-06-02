"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Performance {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  price: number;
}

export default function PlaysPage() {
  const [plays, setPlays] = useState<Performance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/plays/")
      .then((res) => res.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setPlays(data);
          setLoading(false);
        } else if (data.results && Array.isArray(data.results)) {
          setPlays(data.results);
        } else {

          setPlays(data.success ? [] : [data]); 
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Грешка при вземане на пиесите:", err);
        setLoading(false);
      });
  }, []);

  const handleBuyTicket = (performanceId: number) => {
    fetch("http://127.0.0.1:8000/api/buy-ticket/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        performance_id: performanceId,
        quantity: 1, // Купуваме по 1 билет по подразбиране
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("🎉 " + data.message); // Показва съобщение за успех
        } else {
          alert("❌ Грешка: " + (data.error || "Нещо се обърка"));
        }
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Грешка при свързването с бекенда.");
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
        <p className="text-xl animate-pulse">Зареждане на постановките...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-amber-500">Театрален Афиш</h1>
          <Link href="/" className="text-gray-400 hover:text-white transition">
            ← Начало
          </Link>
        </div>

        {plays.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">В момента няма активни постановки.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plays.map((play) => (
              <div key={play.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg border border-gray-700 hover:border-amber-500 transition duration-300 flex flex-col justify-between">
                <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-3 text-white">{play.title || "Заглавие"}</h2>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {play.description || "Няма предоставено описание за това представление."}
                  </p>
                </div>
                
                <div className="p-6 bg-gray-850 border-t border-gray-700 space-y-3">
                  <div className="flex justify-between text-sm text-gray-300">
                    <span>📅 {play.date || "Предстои"}</span>
                    <span>🕒 {play.time ? play.time.substring(0, 5) : "19:00"} ч.</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-bold text-amber-400">{play.price || "0.00"} лв.</span>
                    <button 
                      className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-2 px-4 rounded transition text-sm"
                      onClick={() => handleBuyTicket(play.id)}
                    >
                      Купи Билет
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}