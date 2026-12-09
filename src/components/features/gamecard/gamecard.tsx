import '@/styles/components/features/gamecard/gamecard.css'
import type { GameProps } from '@/interfaces/interfaces'

export default function GameCard({ nombre, img, categoria }: GameProps) {

  return (
    <article className='gamecardcontainer'>
      <div>
        <h3>{nombre}</h3>
        <span>{categoria}</span>
      </div>
      <img src={img} alt={nombre} />
    </article>
  )
}
