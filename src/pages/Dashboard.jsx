import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <main className="dashboard-page">
      <header className="dashboard-heading">
        <p>MINIMARKET TECH</p>
        <h1>Panel de control</h1>
        <span>Accesos rápidos para administrar la tienda.</span>
      </header>

      <section className="dashboard-links" aria-label="Administración de la tienda">
        <article className="dashboard-card">
          <h2>Productos</h2>
          <p>Registra, busca y administra los productos de la tienda.</p>
          <Link to="/catalogo">Ir al catálogo</Link>
        </article>

        <article className="dashboard-card">
          <h2>Categorías</h2>
          <p>Consulta y administra las categorías disponibles.</p>
          <Link to="/categorias">Ir a categorías</Link>
        </article>
      </section>
    </main>
  );
}
