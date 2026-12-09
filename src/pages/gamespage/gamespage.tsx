import '@/styles/pages/gamespage/gamespage.css'
import { videojuegos } from '@/data/games';
import CarruselCards from '@/components/features/carruselcards/carruselcards';
import BarraAvisos from '@/components/features/barraavisos/barraavisos';
import ContainerCardsGames from '@/components/features/containercardsgames/containercardsgames'
import GameBanner from '@/components/features/gamebanner/gamebanner'

// BARRA AVISOS TXT
const texto1 = "Gaming page desarrollada para compratir la pasion por los videojuegos."

export default function GamesPage() {
    return (
        <section>
            <div className="gamespagetitle">
                <h2>VIDEOJUEGOS</h2>
            </div>
            <CarruselCards games={videojuegos} />

            <BarraAvisos color='blanco' texto={texto1}/>
            <GameBanner games={videojuegos} />
            <BarraAvisos color='blanco' texto={texto1}/>

            <ContainerCardsGames games={videojuegos} />

        </section>
    );
};