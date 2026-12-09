import '@/styles/components/features/containercardsgames/containercardsgames.css'
import type { ArrayGamesProps } from '@/interfaces/interfaces';

// Components
import GameCard from "@/components/features/gamecard/gamecard";
import { useState, type ChangeEvent } from 'react';

export default function ContainerCardsGames({ games }: ArrayGamesProps) {

    const [inputval, setInputval] = useState("")
    const [juegosfiltrados, setJuegosfiltrados] = useState(games)

    const HandleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputval(e.target.value)
    }

    const HandleBuscar = () => {
        const termino = inputval.trim().toLowerCase();

        if (!termino) {
            setJuegosfiltrados(games);
            return;
        }

        const res = games.filter((juego) =>
            juego.nombre.toLowerCase().includes(termino)
        );
        setJuegosfiltrados(res);
    }

    return (
        <aside className='gamespagefiltroscontainer'>

            <div className="filtroscontainer">
                <input value={inputval} onChange={HandleChange} onKeyDown={(e) => {
                    if(e.key == "Enter") HandleBuscar();
                }} type="text" placeholder='Buscar por nombre' />
                <button type='button' onClick={HandleBuscar}>Buscar</button>
            </div>

            <section className="gamespagecardscontainer">
                {
                    juegosfiltrados.map((n, i) => (
                        <GameCard key={`${n}-${i}`} categoria={n.categoria} nombre={n.nombre} img={n.img} />
                    ))
                }
            </section>
        </aside>
    )
}
