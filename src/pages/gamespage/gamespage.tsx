import '@/styles/pages/gamespage/gamespage.css'
import type { Games } from '@/interfaces/interfaces'

// Img
import DSTIMG from "@/assets/games/dst.avif"
import RLIMG from "@/assets/games/rl.jpg"
import LOLIMG from "@/assets/games/lol.avif"
import VALOIMG from "@/assets/games/valorant.avif"
import CS2IMG from "@/assets/games/csgo2.avif"
import ELDENIMG from "@/assets/games/eldenring.webp"
import GTAIMG from "@/assets/games/gtav.webp"
import MCIMG from "@/assets/games/minecraft.avif"
import DBDIMG from "@/assets/games/dbd.avif"
import RDR2IMG from "@/assets/games/reddeadredemptiontwo.avif"
import CYBERIMG from "@/assets/games/cyberpunk.avif"
import APEXIMG from "@/assets/games/apex.jpg"
import CarruselCards from '@/components/features/carruselcards/carruselcards';
import BarraAvisos from '@/components/features/barraavisos/barraavisos';
import ContainerCardsGames from '@/components/features/containercardsgames/containercardsgames'

// JUEGOS
const videojuegos: Games[] = [
    { id: 1, nombre: "DONT STARVE TOGETHER", img: DSTIMG },
    { id: 2, nombre: "ROCKET LEAGUE", img: RLIMG },
    { id: 3, nombre: "League of Legends", img: LOLIMG },
    { id: 4, nombre: "Valorant", img: VALOIMG },
    { id: 5, nombre: "Counter Strike 2", img: CS2IMG },
    { id: 6, nombre: "Elden Ring", img: ELDENIMG },
    { id: 7, nombre: "Grand Theft Auto V", img: GTAIMG },
    { id: 8, nombre: "Minecraft", img: MCIMG },
    { id: 9, nombre: "Dead by Daylight", img: DBDIMG },
    { id: 10, nombre: "Red Dead Redemption 2", img: RDR2IMG },
    { id: 11, nombre: "Cyberpunk 2077", img: CYBERIMG },
    { id: 12, nombre: "Apex Legends", img: APEXIMG },
]

// BARRA AVISOS TXT1
const texto1 = "No te olvides de visitar nuestras redes y darnos tu apoyo para seguir creciendo."
// BARRA AVISOS TXT2
const texto2 = "Gaming page desarrollada para compratir la pasion por los videojuegos."

export default function GamesPage() {
    return (
        <section>
            <div className="gamespagetitle">
                <h2>VIDEOJUEGOS</h2>
            </div>

            <BarraAvisos text={texto1}/>

            <CarruselCards games={videojuegos} />

            <BarraAvisos text={texto2}/>

            <ContainerCardsGames games={videojuegos} />

        </section>
    );
};