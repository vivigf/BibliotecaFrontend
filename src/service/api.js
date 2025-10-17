const BASE_URL = "http://localhost:3001/libros";

export const obtener = async () =>{
    try {
        const res = await fetch(BASE_URL);
        if (!res.ok) throw new Error('Error al obtener libros');
        return await res.json();
    } catch (e) {
        console.error("Fetch Error GET:", e);
        return [];
    }
};

export const agregar = async(libro)=>{
    const res = await fetch(BASE_URL,{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(libro)
    });
    if(!res.ok) {
        const err = await res.json();
        throw new Error(`Error al agregar: ${err.message || res.statusText}`);
    }
    return res.json();
};

export const actualizar = async(isbn, libro)=>{
    const res = await fetch(`${BASE_URL}/${isbn}`,{
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(libro)
    });

    if(!res.ok) {
        const err = await res.json();
        throw new Error(`Error al actualizar: ${err.message || res.statusText}`);
    }
    return res.json();
};

export const borrar = async(isbn)=>{
    const res = await fetch (`${BASE_URL}/${isbn}`,{
        method: 'DELETE'
    });
    if(!res.ok) {
        const err = await res.json();
        throw new Error(`Error al eliminar: ${err.message || res.statusText}`);
    }
    return res.json();
};