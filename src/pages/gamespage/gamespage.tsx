import '@/styles/pages/gamespage/gamespage.css'
// Components
import GameCard from "@/components/features/gamecard/gamecard";
// Img
import DSTIMG from "@/assets/dst.avif"
import RLIMG from "@/assets/rl.jpg"
import LOLIMG from "@/assets/lol.avif"
import VALOIMG from "@/assets/valorant.avif"
import CS2IMG from "@/assets/csgo2.avif"
import ELDENIMG from "@/assets/eldenring.webp"
import GTAIMG from "@/assets/gtav.webp"
import MCIMG from "@/assets/minecraft.avif"
import DBDIMG from "@/assets/dbd.avif"
import RDR2IMG from "@/assets/reddeadredemptiontwo.avif"
import CYBERIMG from "@/assets/cyberpunk.avif"
import APEXIMG from "@/assets/apex.jpg"

interface Games {
    id: number;
    nombre: string;
    img: string;
}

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

export default function GamesPage() {
    return (
        <section>
            <div className="gamespagetitle">
                <h2>VIDEOJUEGOS</h2>
            </div>

            <section className="gamespagecontainer">
                {
                    videojuegos.map((n, i) => (
                        <GameCard key={`${n}-${i}`} nombre={n.nombre} img={n.img} />
                    ))
                }
            </section>

        </section>
    );
};