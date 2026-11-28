import { useState } from "react";

export default function FormularioProducto({ productoEditar, categorias = [], guardar }) {
  const [Formulario, setFormulario] = useState(productoEditar);

  function manejarCambio(e) {
    const { name, value } = e.target;
    setFormulario({
      ...Formulario,
      [name]: name === "precio" ? Number(value) : value,
    });
  }

  function agregar(e) {
    e.preventDefault();
    guardar(Formulario);
  }

  const esEdicion = Formulario.id > 0;

  return (
    <form className="producto-form" onSubmit={agregar}>
      <h2 className="producto-form-titulo">
        {esEdicion ? "Editar Producto" : "Nuevo Producto"}
      </h2>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="categoriaId">Categoría</label>
          <select
            id="categoriaId"
            name="categoriaId"
            value={Formulario.categoriaId}
            onChange={manejarCambio}
            required
          >
            <option value="">Selecciona una categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={Formulario.nombre}
            onChange={manejarCambio}
          />
        </div>

        <div className="form-group">
          <label htmlFor="marca">Marca</label>
          <input
            type="text"
            id="marca"
            name="marca"
            value={Formulario.marca}
            onChange={manejarCambio}
          />
        </div>

        <div className="form-group">
          <label htmlFor="precio">Precio</label>
          <input
            type="number"
            id="precio"
            name="precio"
            value={Formulario.precio}
            onChange={manejarCambio}
          />
        </div>

        <div className="form-group">
          <label htmlFor="moneda">Moneda</label>
          <input
            type="text"
            id="moneda"
            name="moneda"
            value={Formulario.moneda}
            onChange={manejarCambio}
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagen">Imagen (URL)</label>
          <input
            type="url"
            id="imagen"
            name="imagen"
            value={Formulario.imagen}
            onChange={manejarCambio}
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="descripcion">Descripción</label>
          <input
            type="text"
            id="descripcion"
            name="descripcion"
            value={Formulario.descripcion}
            onChange={manejarCambio}
          />
        </div>
      </div>

      <div className="form-acciones">
        <button
          type="submit"
          className={`btn-submit ${esEdicion ? "btn-editar" : "btn-guardar"}`}
        >
          {esEdicion ? "Editar" : "Guardar"}
        </button>
      </div>
    </form>
  );
}