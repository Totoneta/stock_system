import type { GameProps } from '@/interfaces/interfaces'

// Img
import DSTIMG from "@/assets/games/dst.avif"
import RLIMG from "@/assets/games/rl.jpg"
import LOLIMG from "@/assets/games/lol.avif"
import VALOIMG from "@/assets/games/valorant.avif"
import CS2IMG from "@/assets/games/csgo2.avif"
import ELDENIMG from "@/assets/games/eldenring.webp"
import GTAIMG from "@/assets/games/gtav.webp"
import MCIMG from "@/assets/games/minecraft.avif"
import DBDIMG from "@/assets/games/dbd.avif"
import RDR2IMG from "@/assets/games/reddeadredemptiontwo.avif"
import CYBERIMG from "@/assets/games/cyberpunk.avif"
import APEXIMG from "@/assets/games/apex.jpg"

// JUEGOS
export const videojuegos: GameProps[] = [
    { id: 1, nombre: "DONT STARVE TOGETHER", img: DSTIMG, categoria: 'Supervivencia multijugador', descripcion: 'Juego cooperativo de supervivencia en un mundo oscuro y hostil lleno de criaturas, recursos y desafios.' },
    { id: 2, nombre: "ROCKET LEAGUE", img: RLIMG, categoria: 'Deportes / Accion', descripcion: 'Futbol vehicular competitivo en arenas cerradas donde autos impulsados por cohetes buscan anotar goles.' },
    { id: 3, nombre: "League of Legends", img: LOLIMG, categoria: 'MOBA', descripcion: 'Batalla multijugador de arena en linea donde dos equipos de cinco campeones compiten por destruir la base rival.' },
    { id: 4, nombre: "Valorant", img: VALOIMG, categoria: 'Shooter tactico', descripcion: 'Shooter competitivo por equipos de 5 contra 5 con disparos precisos y agentes que aportan habilidades especiales.' },
    { id: 5, nombre: "Counter Strike 2", img: CS2IMG, categoria: 'Shooter tactico', descripcion: 'Clasico shooter tactico por rondas donde terroristas y antiterroristas se enfrentan en objetivos estrategicos.' },
    { id: 6, nombre: "Elden Ring", img: ELDENIMG, categoria: 'RPG de accion', descripcion: 'Aventura de rol y accion en un vasto mundo abierto de fantasia oscura con jefes exigentes y exploracion libre.' },
    { id: 7, nombre: "Grand Theft Auto V", img: GTAIMG, categoria: 'Mundo abierto / Accion', descripcion: 'Accion y aventura en mundo abierto ambientada en Los Santos con historia criminal, exploracion y modo online.' },
    { id: 8, nombre: "Minecraft", img: MCIMG, categoria: 'Sandbox / Supervivencia', descripcion: 'Juego de construccion y supervivencia en mundo abierto formado por bloques, con modos creativos y multijugador.' },
    { id: 9, nombre: "Dead by Daylight", img: DBDIMG, categoria: 'Survival horror asimetrico', descripcion: 'Partidas multijugador de terror donde cuatro sobrevivientes intentan escapar de un asesino controlado por otro jugador.' },
    { id: 10, nombre: "Red Dead Redemption 2", img: RDR2IMG, categoria: 'Mundo abierto / Western', descripcion: 'Aventura narrativa en mundo abierto ambientada en el ocaso del Viejo Oeste con alto nivel de detalle e inmersion.' },
    { id: 11, nombre: "Cyberpunk 2077", img: CYBERIMG, categoria: 'RPG / Ciencia ficcion', descripcion: 'RPG de accion en primera persona en la futurista Night City, centrado en implantes ciberneticos y decisiones.' },
    { id: 12, nombre: "Apex Legends", img: APEXIMG, categoria: 'Battle Royale', descripcion: 'Battle royale rapido por escuadrones con personajes de habilidades unicas y movimiento agil.' },
];