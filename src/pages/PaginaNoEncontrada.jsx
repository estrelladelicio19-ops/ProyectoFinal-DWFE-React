import { Link } from "react-router-dom";

export default function PaginaNoEncontrada() {
  return (
    <main className="pagina-no-encontrada">
      <p className="pagina-no-encontrada__codigo">ERROR 404</p>
      <h1>Página no encontrada</h1>
      <p>La dirección que ingresaste no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </main>
  );
}
