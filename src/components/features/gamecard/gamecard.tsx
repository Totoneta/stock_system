import '@/styles/components/features/gamecard/gamecard.css'
import type { GameProps } from '@/interfaces/interfaces'

export default function GameCard({ nombre, img }: GameProps) {

  return (
    <article className='gamecardcontainer'>
      <h3>{nombre}</h3>
      <img src={img} alt={nombre} />
    </article>
  )
}
