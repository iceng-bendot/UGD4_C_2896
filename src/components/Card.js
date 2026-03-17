import React from "react";
import { FaQuestion } from 'react-icons/fa';

// komponen u/ menampilkan satu kartu memori
// props :
// - card : objek yang berisi informasi kartu (id, icon, color, pairid)
// - isflipped: boolean apakah kartu sedang terbuka
// - ismatched: boolean apakah kartu sudah berhasil dicocokkan
// - onflip: fungsi yang dipanggil ketika kartu dibalik
function Card({ card, isFlipped, isMatched, onFlip}) {
    // handler ketika kartu diklik
    // hanya bisa diklik jika kartu belum terbuka dan belum matched
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    // menentukan className berdasarkan status kartu
    const cardClass = `w-20 h-20 flex items-center justify-center text-3xl rounded-xl cursor-pointer select-none transition-all duration-300 transform${isOpen ? 'bg-white shadow-md scale-100' : 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg hover:scale-105 hover:shadow-xl'}
    ${isMatched ? 'opacity-70 ring-2 ring-green-400' : ''}`;

    return (
        <div
            // efek hover 
            onClick={handleClick} 
            className="w-20 h-20 perspective cursor-pointer transition-all duration-200 hover:scale-110 hover:-translate-y-1 hover:shadow-xl"
        >
            <div
            className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
                isOpen ? "rotate-y-180" : ""
            }`}
            >
            {/* sisi depan */}
            <div className="absolute w-full h-full flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg backface-hidden">
                <FaQuestion className="text-white/60 text-xl" />
            </div>

            {/* sisi belakang */}
            <div className={`absolute w-full h-full flex items-center justify-center rounded-xl bg-white shadow-md backface-hidden rotate-y-180
                ${isMatched ? "ring-2 ring-green-400" : ""}`}>
                <span className="animate-bounce-once text-3xl">
                <IconComponent style={{ color: card.color }} />
                </span>
            </div>
            </div>
        </div>
        );
}

export default Card;