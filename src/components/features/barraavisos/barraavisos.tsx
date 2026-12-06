import '@/styles/components/features/barraavisos/barraavisos.css'
import type { BarraAvisosProps } from '@/interfaces/interfaces'


export default function BarraAvisos ({text}: BarraAvisosProps) {
    return(
        <aside className='barraavisoscontainer'>
            <span>{text}</span>
        </aside>
    )
}