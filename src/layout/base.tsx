import type { MainLayoutProps } from '@/interfaces/interfaces';
import NavBar from '../components/ui/navbar/navbar';
import Footer from '../components/ui/footer/footer';



export default function MainLayout({ children }: MainLayoutProps) {
    return (
        <>
            <NavBar />
            <main>{children}</main>
            <Footer />
        </>
    )
}
