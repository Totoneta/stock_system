import { Link } from "react-router-dom";
import "@/styles/components/ui/navbar.css"

export default function NavBar() {
  return (
    <header>
      <nav className="navbar">
        <div>
          <svg className="menuiconnavbar" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path fill="currentColor" d="M5 6h.01a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2m4 0h10a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2m-4 5h.01a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2m4 0h10a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2m-4 5h.01a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2m4 0h10a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2" />
          </svg>

        </div>
        <ul className="listnavbar">
          <li>
            <Link to="/">
              <svg
                className="iconnavbar"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m3 11l7.671-6.819a2 2 0 0 1 2.658 0L21 11m-2-1.778V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.222"
                />
              </svg>Inicio</Link>
          </li>
          <li>
            <Link to="/games">
              <svg
                className="iconnavbar"
                xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <path fill="currentColor" d="M20 8h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2M7 14l-3-2l3-2zm5 6l-2-3h4zm0-6a2 2 0 1 1 .001-4.001A2 2 0 0 1 12 14m-2-7l2-3l2 3zm7 7v-4l3 2z" />
              </svg>
              Juegos</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
