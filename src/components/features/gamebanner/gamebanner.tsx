import "@/styles/components/features/gamebanner/gamebanner.css"
import type { ArrayGamesProps } from "@/interfaces/interfaces"
import { useState, type CSSProperties } from "react"

export default function GameBanner({ games }: ArrayGamesProps) {
    const [pausado, setPausado] = useState(false);

    const style: CSSProperties = {
        animationPlayState: pausado ? "paused" : "running"
    };

    return (
        <section className="gamebannercontainer">
            <h3>JUEGOS FAVORITOS DEL MES</h3>
            <ul className="gamebannerlistcontainer" style={style} onClick={() => setPausado((prev) => !prev)}>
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