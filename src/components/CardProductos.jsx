import { useEffect, useLayoutEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { obtenerProductos } from "../services/ProductoServices";
import "../estilosCatalogo.css";


export default function CardProducto() {
    const { id } = useParams();
    const [producto, setProducto] = useState(null
    );
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useLayoutEffect(() => {
      window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
    let componenteActivo = true;

    async function cargarProducto() {
      setCargando(true);
      setError("");

      try {
        const productos = await obtenerProductos();
        const encontrado = productos.find((item) => String(item.id) === id);

        if (componenteActivo) {
          setProducto(encontrado ?? null);
          if (!encontrado) setError("No se encontró el producto solicitado.");
        }
      } catch (errorCarga) {
        if (componenteActivo) {
          setError(errorCarga instanceof Error ? errorCarga.message : "Error al cargar el producto.");
        }
      } finally {
        if (componenteActivo) setCargando(false);
      }
    }

    cargarProducto();
    return () => {
      componenteActivo = false;
    };
  }, [id]);

  if (cargando) {
    return (
      <main className="detalle-producto-page">
        <p className="detalle-producto-estado">Cargando producto...</p>
      </main>
    );
  }

  if (error || !producto) {
    return (
      <main className="detalle-producto-page">
        <p className="detalle-producto-estado" role="alert">
          {error || "No se encontró el producto solicitado."}
        </p>
      </main>
    );
  }

    return (
        <main className="detalle-producto-page">
          <article className="detalle-producto-card">
                <div className="detalle-producto-visual">
                  <div className="detalle-producto-imagen">
                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="producto-imagen"
                        decoding="async"
                    />
                  </div>
                </div>
                <div className="detalle-producto-info">
                  <span className="detalle-producto-marca">{producto.marca}</span>
                  <h1 className="detalle-producto-nombre">{producto.nombre}</h1>
                  <p className="detalle-producto-descripcion">{producto.descripcion}</p>
                  <p className="detalle-producto-precio">
                    {producto.precio} <span>{producto.moneda}</span>
                  </p>
                  <p className="detalle-producto-categoria">
                    Categoría: <span>{producto.categoriaId}</span>
                  </p>
                </div>
          </article>
        </main>
    )
}