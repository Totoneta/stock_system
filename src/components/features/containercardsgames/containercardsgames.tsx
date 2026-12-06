import '@/styles/components/features/containercardsgames/containercardsgames.css'
import type { ContainerCardsGamesProps } from '@/interfaces/interfaces';

// Components
import GameCard from "@/components/features/gamecard/gamecard";

export default function ContainerCardsGames({games}:ContainerCardsGamesProps) {
  return (
    <section className="gamespagecontainer">
                {
                    games.map((n, i) => (
                        <GameCard key={`${n}-${i}`} nombre={n.nombre} img={n.img} />
                    ))
                }
            </section>
  )
}
