import type { InputImgTxtProps } from "@/interfaces/interfaces"
import "@/styles/components/features/introimgtxt/introimgtxt.css"
import type { CSSProperties } from "react"
// Img
import GAMESIMG from "@/assets/fondos/fondogaming.jpg"


export default function IntroImgTxt({texto, subtexto}: InputImgTxtProps) {
    const fondo :CSSProperties = {
        background: `url(${GAMESIMG})`,
        backgroundPosition: "center",
        backgroundSize: "cover"
    }

  return (
    <div className="introimgtxtcontainer" style={fondo}>
        <h2>{texto}</h2>
        <span>{subtexto}</span>
    </div>
  )
}

