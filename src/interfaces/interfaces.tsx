// App
import type { ReactNode } from 'react'
export interface MainLayoutProps {
    children: ReactNode;
}

// Input Img Text
export interface InputImgTxtProps {
    texto: string
    subtexto: string
}

// Games
export interface GameProps {
    id?: number;
    nombre: string;
    img: string;
    descripcion?: string
    categoria: string
}

export interface ArrayGamesProps {
    games: GameProps[];
    itemsxpage?: number;
}

export interface BarraAvisosProps {
    texto: string
    color: string
}