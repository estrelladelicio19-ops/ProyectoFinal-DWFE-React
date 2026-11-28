const URL_API = "http://localhost:3000/api/productos";

async function leerRespuesta(respuesta, mensajeError) {
    const contenido = await respuesta.text();

    if (!respuesta.ok) {
        throw new Error(contenido || `${mensajeError} (HTTP ${respuesta.status})`);
    }

    return contenido ? JSON.parse(contenido) : null;
}

export async function obtenerProductos()
{
    const response = await fetch(URL_API);
    const resultado = await leerRespuesta(response, "Error al cargar productos");
    if (!resultado || !Array.isArray(resultado.data)) {
        throw new Error("La respuesta de productos no contiene una lista válida");
    }

    return resultado.data;
}

export async function guardarProducto(producto) {    
    const respuesta = await fetch(URL_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
    });    

    return leerRespuesta(respuesta, "Error al guardar producto");
}

export async function borrarProducto(id) {    
    const respuesta = await fetch(`${URL_API}/${encodeURIComponent(id)}`, {
        method: "DELETE"
    });

    return leerRespuesta(respuesta, "Error al eliminar producto");
}

export async function actualizarProducto(id,producto) {    
    const respuesta = await fetch(`${URL_API}/${encodeURIComponent(id)}`,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
    });    

    return leerRespuesta(respuesta, "Error al actualizar producto");
}