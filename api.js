const API_BASE = 'https://rickandmortyapi.com/api';

async function fetchData(endpoint) {
    // Modo Offline: Si no hay red, lee del localStorage
    if (!navigator.onLine) {
        console.log(`Modo offline activo: Cargando ${endpoint} desde caché.`);
        return Storage.get(endpoint) || [];
    }

    try {
        const response = await fetch(`${API_BASE}/${endpoint}`);
        const data = await response.json();
        Storage.save(endpoint, data.results); // Guardar en caché
        return data.results;
    } catch (error) {
        console.error("Error al consumir la API:", error);
        return Storage.get(endpoint) || [];
    }
}