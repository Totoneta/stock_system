import '@/styles/components/features/barraavisos/barraavisos.css'
import type { BarraAvisosProps } from '@/interfaces/interfaces'


export default function BarraAvisos ({texto, color}: BarraAvisosProps) {
    return(
        <aside className={color == 'blanco' ? 'barraavisoscontainerblanco' : 'barraavisoscontainernegro'}>
            <span>{texto}</span>
        </aside>
    )
}