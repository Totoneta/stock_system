import { useState } from "react";
import GameCard from "@/components/features/gamecard/gamecard";
import "@/styles/components/features/carruselcards/carruselcards.css";
import type { ArrayGamesProps } from "@/interfaces/interfaces";

// Imagenes
import LArrow from "@/assets/leftarrow.svg"
import RArrow from "@/assets/rightarrow.svg"

export default function CarruselCards({
    games,
    itemsxpage = 4,
}: ArrayGamesProps) {
    const [pageIndex, setPageIndex] = useState(0);

    const totalpages = Math.max(1, Math.ceil(games.length / itemsxpage));
    const start = pageIndex * itemsxpage;
    const visibleGames = games.slice(start, start + itemsxpage);

    const handlePrev = () => {
        setPageIndex((prev) => (prev === 0 ? totalpages - 1 : prev - 1));
    };

    const handleNext = () => {
        setPageIndex((prev) => (prev === totalpages - 1 ? 0 : prev + 1));
    };

    return (
        <div className="carruselcardscontainer">
            <button
                type="button"
                className="carruselcardsarrow"
                onClick={handlePrev}
                aria-label="Página anterior de juegos"
            >
                <img src={LArrow} alt="" />
            </button>

            <div className="carruselcardsgrid">
                {visibleGames.map((juego) => (
                    <GameCard
                        key={juego.id}
                        nombre={juego.nombre}
                        img={juego.img}
                        categoria={juego.categoria}
                        
                    />
                ))}
            </div>

            <button
                type="button"
                className="carruselcardsarrow"
                onClick={handleNext}
                aria-label="Página siguiente de juegos"
            >
                <img src={RArrow} alt="" />
            </button>
        </div>
    );
}