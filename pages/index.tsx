// next_frontend/src/app/page.tsx
import { useEffect, useState } from "react";

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from "next/router";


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
            <Link href="/productions" className="text-sm font-medium hover:text-red-600 transition">Постановки</Link>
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
          <Link href="/theatres" className="bg-gray-900 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition shadow">
            Разгледай театрите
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
        <h2 className="text-4xl font-bold text-gray-950">Популярни театри</h2>
        <Link href="/theatres" className="text-red-600 font-medium hover:text-red-700 flex items-center gap-1.5 transition">
          Виж всички <span>→</span>
        </Link>
      </div>

  {/* Решетка (Grid) от картички */ }
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {theatres.map((theatre) => (
      <div key={theatre.id} className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-2xl transition-shadow duration-300">

        {/* Снимка на театъра */}
        <div className="relative h-64 bg-gray-200 overflow-hidden">
          <div className="absolute inset-0 bg-gray-300 animate-pulse group-hover:scale-105 transition-transform duration-500" />
          {/* Тук след време ще сложим реална <Image /> от Next */}
        </div>

        {/* Съдържание на картичката */}
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-950 mb-2 group-hover:text-red-700 transition">
            {theatre.name}
          </h3>
          <p className="text-gray-600 flex items-center gap-2 mb-6">
            <span className="text-red-500">📍</span> {theatre.location}
          </p>
          <Link href={`/plays/${theatre.id}`} className="block w-full text-center bg-gray-50 text-gray-900 px-6 py-3.5 rounded-xl font-semibold hover:bg-red-50 hover:text-red-700 transition border border-gray-200 hover:border-red-200">
            Виж повече
          </Link>
        </div>
      </div>
    ))}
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