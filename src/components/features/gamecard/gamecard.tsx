import '@/styles/components/features/gamecard/gamecard.css'

interface GameCardProp {
    nombre: string
    img: string
}

export default function GameCard({nombre, img}: GameCardProp) {
  return (
    <article className='gamecardcontainer'>
        <h3>{nombre}</h3>
        <img src={img} alt={nombre} />
    </article>
  )
}
