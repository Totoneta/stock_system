import '@/styles/components/features/containercardsgames/containercardsgames.css'
import type { ArrayGamesProps } from '@/interfaces/interfaces';

// Components
import GameCard from "@/components/features/gamecard/gamecard";

export default function ContainerCardsGames({games}:ArrayGamesProps) {
  return (
    <section className="gamespagecontainer">
                {
                    games.map((n, i) => (
                        <GameCard key={`${n}-${i}`} categoria={n.categoria} nombre={n.nombre} img={n.img} />
                    ))
                }
            </section>
  )
}
