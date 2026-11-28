import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  guardarProducto,
  obtenerProductos,
  borrarProducto,
  actualizarProducto,
} from "../services/ProductoServices";
import { obtenerCategoria } from "../services/CategoriaProducto";
import FormularioProducto from "../components/FormularioProducto";
import "../estilosEstrella.css";
import "../estilosCatalogo.css";

export default function CatalogoProductos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargandoProductos, setCargandoProductos] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [versionFormulario, setVersionFormulario] = useState(0);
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
  const [searchParams] = useSearchParams();
  const categoriaIdFiltro = searchParams.get("categoriaId");
  const categoriaNombreFiltro = searchParams.get("categoriaNombre");

  function normalizarCategoria(valor) {
    const clave = String(valor ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    if (clave.startsWith("computacion")) return "computacion";
    if (clave.startsWith("celulares") || clave.startsWith("celurares")) return "celulares";
    if (clave.startsWith("gaming")) return "gaming";
    if (clave.startsWith("smart")) return "smarthome";
    return clave;
  }

  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      (!categoriaIdFiltro && !categoriaNombreFiltro) ||
      String(producto.categoriaId) === categoriaIdFiltro ||
      (categoriaNombreFiltro &&
        normalizarCategoria(producto.categoriaId) ===
          normalizarCategoria(categoriaNombreFiltro));
    const coincideBusqueda = String(producto.nombre ?? "")
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());

    return coincideCategoria && coincideBusqueda;
  });

  async function listar() {
    const resultado = await obtenerProductos();
    setProductos(resultado);
  }

  async function agregarProducto(producto) {
    setMensaje(producto.id > 0 ? "Actualizando producto..." : "Guardando producto...");

    try {
      if (producto.id > 0) {
        await actualizarProducto(producto.id, producto);
      } else {
        await guardarProducto(producto);
      }

      await listar();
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
      setVersionFormulario((version) => version + 1);
      setMensaje(producto.id > 0 ? "Producto actualizado." : "Producto guardado.");
    } catch (error) {
      setMensaje(error instanceof Error ? error.message : "Error al guardar el producto.");
    }
  }

  async function eliminarProducto(producto) {
    const confirmado = window.confirm(`¿Deseas eliminar el producto "${producto.nombre}"?`);
    if (!confirmado) return;

    setMensaje("Eliminando Producto... Por favor espere.");

    try {
      await borrarProducto(producto.id);
      await listar();
      setMensaje("Producto eliminado.");
    } catch (error) {
      setMensaje(error instanceof Error ? error.message : "Error al eliminar el producto.");
    }
  }

  function editarProducto(productoeditar) {
    const categoriaActual = categorias.find((categoria) =>
      String(categoria.id) === String(productoeditar.categoriaId) ||
      normalizarCategoria(categoria.nombre) === normalizarCategoria(productoeditar.categoriaId)
    );

    setProductoEditar({
      ...productoeditar,
      categoriaId: categoriaActual
        ? String(categoriaActual.id)
        : String(productoeditar.categoriaId ?? ""),
    });
    setVersionFormulario((version) => version + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    async function cargarCatalogo() {
      try {
        const [productosCargados, categoriasCargadas] = await Promise.all([
          obtenerProductos(),
          obtenerCategoria(),
        ]);
        setProductos(productosCargados);
        setCategorias(categoriasCargadas);
      } catch (error) {
        setMensaje(error instanceof Error ? error.message : "Error al cargar el catálogo.");
      } finally {
        setCargandoProductos(false);
      }
    }

    cargarCatalogo();
  }, []);

  return (
    <main className="catalogo-page">
      <header className="catalogo-encabezado">
        <p className="catalogo-etiqueta">MINIMARKET TECH</p>
        <h1>Catálogo de productos</h1>
        <p>Encuentra tecnología para tu día a día.</p>
      </header>

      <section className="catalogo-formulario">
        <FormularioProducto
          key={versionFormulario}
          productoEditar={productoEditar}
          categorias={categorias}
          guardar={agregarProducto}
        />
      </section>

      {mensaje && <div className="catalogo-mensaje" role="status">{mensaje}</div>}

      <div className="catalogo-busqueda">
        <label htmlFor="buscar-producto">Buscar productos por nombre</label>
        <input
          id="buscar-producto"
          type="search"
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
          placeholder="Escribe el nombre del producto"
        />
      </div>

      <section className="products-container">
        <header className="catalogo-listado-encabezado">
          <h2>
            {categoriaNombreFiltro ? `Productos de ${categoriaNombreFiltro}` : "Productos disponibles"}
          </h2>
          <span>{productosFiltrados.length} productos</span>
        </header>

        {cargandoProductos ? (
          <p className="catalogo-vacio" role="status">Cargando productos...</p>
        ) : productosFiltrados.length === 0 ? (
          <p className="catalogo-vacio">
            {busqueda
              ? "No se encontraron productos con ese nombre."
              : categoriaNombreFiltro
                ? `No hay productos registrados para ${categoriaNombreFiltro}.`
                : "Todavía no hay productos para mostrar."}
          </p>
        ) : productosFiltrados.map((e) => (
          <article key={e.id} className="catalogo-card">
            <div className="producto-img-box">
              <img
                src={e.imagen}
                alt={e.nombre}
                className="producto-imagen"
                loading="lazy"
                decoding="async"
              />
            </div>

            <h3 className="catalogo-card-nombre">{e.nombre}</h3>
            <p className="catalogo-card-precio">
              {e.precio} {e.moneda}
            </p>
            <div className="catalogo-card-acciones">
              <button
                type="button"
                className="category-button category-button--edit"
                onClick={() => editarProducto(e)}
              >
                Editar
              </button>
              <button
                type="button"
                className="category-button category-button--delete"
                onClick={() => eliminarProducto(e)}
              >
                Eliminar
              </button>
              <button
                type="button"
                className="btn-ver-detalle"
                onClick={() => navegar(`/productos/${e.id}`)}
              >
                Ver detalle
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}