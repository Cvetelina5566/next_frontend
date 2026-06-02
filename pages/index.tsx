// next_frontend/src/app/page.tsx
import { useEffect, useState } from "react";

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from "next/router";

interface LatestPlay {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  price: number;
}

function getTheatres() {

  return [
    { id: 1, name: "Народен театър 'Иван Вазов'", location: "София, Център", image: "/images/naroden.jpg" },
    { id: 2, name: "Сатиричен театър 'Алеко Константинов'", location: "София, ул. Стефан Караджа", image: "/images/satira.jpg" },
    { id: 3, name: "Театър 'Българска армия'", location: "София, бул. Г.С.Раковски", image: "/images/army.jpg" },
  ];
}

export default function HomePage() {
  const theatres = getTheatres();
  const router = useRouter();
  const [isPr, setIsPr] = useState(false);
  const [latestPlays, setLatestPlays] = useState<LatestPlay[]>([]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    router.push("/auth/login");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const prStatus = localStorage.getItem("is_pr");
      if (prStatus === "true") {
        setIsPr(true);
      }
    }
  }, []);

  useEffect(() => {
    // Взимаме само 3-те най-нови пиеси
    fetch("http://127.0.0.1:8000/api/plays/latest/")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setLatestPlays(data);
      })
      .catch((err) => console.error("Грешка при зареждане на нови пиеси:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* 1. НАВИГАЦИЯ (NAVBAR) */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Лого / Име на проекта */}
          <Link href="/" className="text-3xl font-extrabold text-red-700 hover:text-red-800 transition">
            Curtain<span className="text-gray-900">Call</span>
          </Link>


          {/* Меню с линкове */}
          <div className="flex items-center gap-6">
            <Link href="/theatres" className="text-sm font-medium hover:text-red-600 transition">Театри</Link>
            <Link href="/plays/page" className="text-sm font-medium hover:text-red-600 transition">Постановки</Link>
            <Link href="/login" className="bg-red-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-red-700 transition shadow-sm">
              <button
                className="btn btn-danger"
                onClick={() => router.push("/register")}
              >
                Register
              </button>
            </Link>
            <>

              <button
                className="btn btn-primary"
                onClick={() => router.push("/login")}
              >
                Login
              </button>
            </>
            {isPr && (
              <Link href="/plays/new-play">
                <button style={{ backgroundColor: "#22c55e", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
                  ➕ Създай ново представление
                </button>
              </Link>
            )}
          </div>
        </div >
      </nav >

    {/* 2. ГЛАВНА СЕКЦИЯ (HERO) */ }
    < header className = "bg-white border-b border-gray-100" >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-950 mb-6">
          Открий магията на <span className="text-red-600">театъра</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Всички постановки, театри и билети на едно място. Твоето следващо незабравимо преживяване започва тук. Дипломна работа на Цветелина.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/plays/page">
          <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg transition text-lg">
            Разгледай Афиша
          </button>
        </Link>
          <Link href="/about" className="bg-gray-100 text-gray-900 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-200 transition border border-gray-200">
            Научи повече
          </Link>
        </div>
      </div>
      </header >

    {/* 3. СЕКЦИЯ С ТЕАТРИ */ }
    < main className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" >
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-bold text-gray-950">Наскоро добавени постановки</h2>
        <Link href="/plays/page" className="text-red-600 font-medium hover:text-red-700 flex items-center gap-1.5 transition">
          Виж всички <span>→</span>
        </Link>
      </div>

  {/* Решетка (Grid) от картички */ }
  <div className="grid grid-cols-1">
    {latestPlays.length === 0 ? (
          <p className="text-gray-400 text-center">Няма наскоро добавени постановки.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPlays.map((play) => (
              <div key={play.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-amber-500 transition duration-300 flex flex-col justify-between">
                <div>
                  <span className="bg-amber-500/10 text-amber-400 text-xs px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">Ново</span>
                  <h3 className="text-xl font-bold mt-3 mb-2 text-white">{play.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{play.description}</p>
                </div>
                
                <div className="border-t border-gray-700 pt-4 mt-2 space-y-2">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>📅 {play.date}</span>
                    <span>🕒 {play.time ? play.time.substring(0, 5) : "19:00"} ч.</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-lg font-bold text-amber-400">{play.price} лв.</span>
                    <Link href="/plays/page">
                      <button className="text-xs bg-gray-700 hover:bg-amber-500 hover:text-gray-900 text-white font-bold py-1.5 px-3 rounded transition">
                        Детайли
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </main >

    {/* 4. ДОЛНА ЛЕНТА (FOOTER) */ }
    < footer className = "bg-gray-950 text-gray-300 mt-20 border-t border-gray-800" >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} CurtainCall. Всички права запазени.</p>
        <p className="mt-2 text-gray-500">Проект за дипломна работа.</p>
      </div>
      </footer >

    </div >
  );
}