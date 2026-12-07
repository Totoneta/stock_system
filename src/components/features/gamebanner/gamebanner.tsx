import "@/styles/components/features/gamebanner/gamebanner.css"
import type { ArrayGamesProps } from "@/interfaces/interfaces"

export default function GameBanner({ games }: ArrayGamesProps) {
    return (
        <section className="gamebannercontainer">
            <ul className="gamebannerlistcontainer">
            {
                games.map((game) => {
                    return (
                        <li className="gamebannercardcontainer" key={game.categoria + game.nombre}>
                            <img src={game.img} alt={game.nombre} />
                            <div className="gamebannertextcontainer">
                                <h4>{game.nombre}</h4>
                                <span>{game.descripcion}</span>
                                <button type="button">{game.categoria}</button>
                            </div>
                        </li>
                    )
                })
            }
            </ul>
        </section>
    )
}