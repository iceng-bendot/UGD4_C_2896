'use client';
// Import React dan hook useState untuk mengelola state komponen
import React, { useState, useEffect } from 'react';
// Import komponen GameBoard dan ScoreBoard
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
// Import react-icons
// import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBell, FaHorse, FaAccessibleIcon, FaAngellist, FaGrimace, FaGrin, FaGrinBeamSweat} from 'react-icons/fa';
import Image from "next/image";

// Daftar icon yang digunakan sebagai isi kartu (4 pasang = 8 kartu)
const ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaBell, color: '#b3ff00' },
  { icon: FaHorse, color: '#5a2500bf' },
  { icon: FaAccessibleIcon, color: '#2d05dfbf' },
  { icon: FaAngellist, color: '#00fbffbf' },

];

// Fungsi untuk mengacak urutan array menggunakan algoritma Fisher-Yates
// Menerima parameter 'array' dan mengembalikan array yang sudah diacak
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Fungsi untuk membuat set kartu baru
// Menggandakan setiap icon (untuk membuat pasangan), lalu mengacak urutannya
const createCards = (pairs) => {
  const selectedIcons = ICONS.slice(0, pairs);

  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);

  return shuffleArray(paired);
};

export default function Home() {

  const [difficulty, setDifficulty] = useState("easy");

  // State 'cards' menyimpan array kartu yang sudah diacak
  const [cards, setCards] = useState([]);

  // State 'flippedCards' menyimpan id kartu yang sedang terbuka (maks 2)
  const [flippedCards, setFlippedCards] = useState([]);

  // State 'matchedCards' menyimpan id kartu yang sudah berhasil dicocokkan
  const [matchedCards, setMatchedCards] = useState([]);

  // State 'moves' menyimpan jumlah percobaan yang dilakukan pemain
  const [moves, setMoves] = useState(0);

  // fungsi buat timer
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  }, [difficulty]);


  const pairs =
  difficulty === "easy" ? 4 :
  difficulty === "medium" ? 6 :
  8;

  const gridLayout =
  difficulty === "easy"
    ? "grid-cols-4 grid-rows-2"
    : difficulty === "medium"
    ? "grid-cols-4 grid-rows-3"
    : "grid-cols-4 grid-rows-4";

  // useEffect untuk inisialisasi kartu saat komponen pertama kali dirender
  useEffect(() => {
    setCards(createCards(pairs));
  }, [pairs]);
  // useEffect untuk mengecek kecocokan setiap kali 2 kartu terbuka
  useEffect(() => {
    // Hanya cek jika sudah ada 2 kartu terbuka
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      // Tambah jumlah percobaan setiap kali 2 kartu dibuka
      setMoves(prev => prev + 1);

      // Jika kedua kartu memiliki pairId yang sama, berarti cocok
      if (firstCard.pairId === secondCard.pairId) {
        // Tambahkan kedua kartu ke matchedCards
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        // Jika tidak cocok, tutup kembali setelah 800ms
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  // Fungsi untuk membalik kartu ketika diklik
  // Menerima parameter 'id' untuk mengidentifikasi kartu yang diklik
  const handleCardFlip = (id) => {
    // Hanya izinkan membalik jika kurang dari 2 kartu terbuka
    // dan kartu yang diklik bukan kartu yang sudah terbuka
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  // Fungsi untuk mereset permainan ke kondisi awal
  const resetGame = () => {
    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  };

  return (
    // Container utama dengan background gradient dan tinggi minimal sesuai viewport
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 bg-[length:400%_400%] animate-aurora">
      {/* Judul aplikasi */}
      <h1 className="text-4xl flex justify-center items-center font-bold mb-6 flex gap-3 bg-gradient-to-r from-purple-100 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
        <Image
          src="/diaz1.jpeg"
          alt="anjay diaz"
          width={80}
          height={80}
          className="animate-spin"
        />
        Memory Card
      </h1>

      {/* tombol easy medium hard */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setDifficulty("easy")}
          className={`px-5 py-4 rounded-full font-bold flex items-center justify-center gap-3 ${
            difficulty === "easy"
              ? "bg-yellow-500 text-black"
              : "bg-white/10 text-white"
          }`}
        >
          <FaGrin className={`${
            difficulty === "easy"
              ? "text-black"
              : "text-indigo-300"
              }`} />Easy (4)
        </button>

        <button
          onClick={() => setDifficulty("medium")}
          className={`px-5 py-4 rounded-full font-bold flex items-center justify-center gap-3 ${
            difficulty === "medium"
              ? "bg-yellow-500 text-black"
              : "bg-white/10 text-white"
          }`}
        >
          <FaGrimace className={`${
              difficulty === "medium"
                ? "text-black"
                : "text-indigo-300"
            }`}/>Medium (6)
        </button>

        <button
          onClick={() => setDifficulty("hard")}
          className={`px-5 py-4 rounded-full font-bold flex items-center justify-center gap-3 ${
            difficulty === "hard"
              ? "bg-yellow-500 text-black"
              : "bg-white/10 text-white"
          }`}
        >
          <FaGrinBeamSweat
            className={`${
              difficulty === "hard"
                ? "text-black"
                : "text-indigo-300"
            }`}
          />Hard (8)
        </button>

      </div>

      {/* Komponen ScoreBoard untuk menampilkan skor */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={pairs}
        onReset={resetGame}
        time={time}
      />

      {/* Komponen GameBoard untuk menampilkan grid kartu */}
      <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-2xl">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
          gridLayout={gridLayout}
        />
      </div>
    </div>
  );
}
