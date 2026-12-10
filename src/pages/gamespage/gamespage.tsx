import '@/styles/pages/gamespage/gamespage.css'
// Data
import { videojuegos } from '@/data/games';
// Componentes
import CarruselCards from '@/components/features/carruselcards/carruselcards';
import BarraAvisos from '@/components/features/barraavisos/barraavisos';
import ContainerCardsGames from '@/components/features/containercardsgames/containercardsgames'
import GameBanner from '@/components/features/gamebanner/gamebanner'
import IntroImgTxt from '@/components/features/introimgtxt/introimgtxt';


// BARRA AVISOS TXT
const texto1 = "Gaming page desarrollada para compratir la pasion por los videojuegos."
// INTRO IMG TXT
const texto2 = "Bienvenido Gamer"
const subtexto2 = "Encuentra tu juego favorito aqui!"

export default function GamesPage() {
    return (
        <section>
            <div className="gamespagetitle">
                <h2>VIDEOJUEGOS</h2>
            </div>

            <IntroImgTxt texto={texto2} subtexto={subtexto2} />
            <BarraAvisos color='blanco' texto={texto1}/>

            <CarruselCards games={videojuegos} />

            <GameBanner games={videojuegos} />
            <BarraAvisos color='blanco' texto={texto1}/>

            <ContainerCardsGames games={videojuegos} />

        </section>
    );
};