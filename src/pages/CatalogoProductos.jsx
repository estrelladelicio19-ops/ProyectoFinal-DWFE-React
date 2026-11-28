import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  guardarProducto,
  obtenerProductos,
  borrarProducto,
  actualizarProducto,
} from "../services/ProductoServices";
import FormularioProducto from "./FormularioProducto";
import "../estilosEstrella.css";

export default function CatalogoProductos() {
  const [productos, setProductos] = useState([]);
  const [productoEditar, setProductoEditar] = useState({
    id: 0,
    marca: "",
    nombre: "",
    descripcion: "",
    precio: 0,
    moneda: "",
    imagen: "",
    categoriaId: "",
  });
  const [mensaje, setMensaje] = useState("");
  const navegar = useNavigate();

  async function listar() {
    const resultado = await obtenerProductos();
    setProductos(resultado);
  }

  async function agregarProducto(producto) {
    if (producto.id > 0) {
      await actualizarProducto(producto.id, producto);
    } else {
      await guardarProducto(producto);
    }

    setProductoEditar({
      id: 0,
      marca: "",
      nombre: "",
      descripcion: "",
      precio: 0,
      moneda: "",
      imagen: "",
      categoriaId: "",
    });
    listar();
  }

  async function eliminarProducto(id) {
    setMensaje("Eliminando Producto... Por favor espere.");
    await borrarProducto(id);
    listar();
    setMensaje("");
  }

  function editarProducto(productoeditar) {
    setProductoEditar(productoeditar);
  }

  function verDetalle(producto) {
    navegar(`/producto/${producto.id}`, { state: { producto } });
  }

  useEffect(() => {
    listar();
  }, []);

  return (
    <main className="catalogo-page">
      <section className="catalogo-formulario">
        <FormularioProducto
          productoEditar={productoEditar}
          guardar={agregarProducto}
        />
      </section>

      {mensaje && <div className="catalogo-mensaje">{mensaje}</div>}

      <section className="products-container">
        {productos.map((e) => (
          <article key={e.id} className="catalogo-card">
            <div className="producto-img-box">
              <img
                src={e.imagen}
                alt={e.nombre}
                className="producto-imagen"
              />
            </div>

            <h3 className="catalogo-card-nombre">{e.nombre}</h3>

            <p className="catalogo-card-precio">
              {e.precio} {e.moneda}
            </p>

            <button
              type="button"
              className="btn-ver-detalle"
              onClick={() => navegar(`/productos/:id`)}
            >
              Ver detalle
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}