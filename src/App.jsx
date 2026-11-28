import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css'
import './estilosJohan.css';
import './estilosEstrella.css'
import './responsive.css';

const LayoutPrincipal = lazy(() => import('./Layout/LayoutPrincipal'));
const Inicio = lazy(() => import('./pages/Inicio'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ExperienciaSmart = lazy(() => import('./pages/ExperienciaSmart'));
const CategoriaProductos = lazy(() => import('./pages/CategoriaProductos'));
const CatalogoProductos = lazy(() => import('./pages/CatalogoProductos'));
const CardProducto = lazy(() => import('./components/CardProductos'));
const Contactanos = lazy(() => import('./pages/Contactanos'));
const NuestroEquipo = lazy(() => import('./pages/NuestroEquipo'));
const PaginaNoEncontrada = lazy(() => import('./pages/PaginaNoEncontrada'));

export default function App() {
  return (
    <Suspense fallback={<main className="app-cargando">Cargando página...</main>}>
      <Routes>
        <Route path="/" element={<LayoutPrincipal />}>
          <Route index element={<Inicio />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ExperienciaSmart" element={<ExperienciaSmart />} />
          <Route path="/categorias" element={<CategoriaProductos />} />
          <Route path="/catalogo" element={<CatalogoProductos />} />
          <Route path="/productos/:id" element={<CardProducto />} />
          <Route path="/contactanos" element={<Contactanos />} />
          <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
