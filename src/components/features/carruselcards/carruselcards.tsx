import { useState } from "react";
import GameCard from "@/components/features/gamecard/gamecard";
import "@/styles/components/features/carruselcards/carruselcards.css";

export interface Game {
    id: number;
    nombre: string;
    img: string;
}

interface CarruselCardsProps {
    games: Game[];
    itemsxpage?: number;
}

export default function CarruselCards({
    games,
    itemsxpage = 4,
}: CarruselCardsProps) {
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
                <svg
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path fill="currentColor" d="m4.431 12.822l13 9A1 1 0 0 0 19 21V3a1 1 0 0 0-1.569-.823l-13 9a1.003 1.003 0 0 0 0 1.645" />
                </svg>
            </button>

            <div className="carruselcardsgrid">
                {visibleGames.map((juego) => (
                    <GameCard
                        key={juego.id}
                        nombre={juego.nombre}
                        img={juego.img}
                    />
                ))}
            </div>

            <button
                type="button"
                className="carruselcardsarrow"
                onClick={handleNext}
                aria-label="Página siguiente de juegos"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path fill="currentColor" d="M5.536 21.886a1 1 0 0 0 1.033-.064l13-9a1 1 0 0 0 0-1.644l-13-9A1 1 0 0 0 5 3v18a1 1 0 0 0 .536.886" />
                </svg>
            </button>
        </div>
    );
}