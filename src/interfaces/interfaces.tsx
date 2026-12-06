// App
import type { ReactNode } from 'react'
export interface MainLayoutProps {
    children: ReactNode;
}

// Games
export interface Games {
    id: number;
    nombre: string;
    img: string;
}

export interface ContainerCardsGamesProps {
    games: Games[];
}

export interface CarruselCardsProps {
    games: Games[];
    itemsxpage?: number;
}

export interface BarraAvisosProps {
    text: string
}

export interface GameCardProp {
  nombre: string
  img: string
}
