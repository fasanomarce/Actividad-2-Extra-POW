let appState = {
    characters: [],
    episodes: [],
    sortOrder: { characters: 1, episodes: 1 } // 1 ascendente, -1 descendente
};

async function initApp() {
    appState.characters = await applyEdits(await fetchData('character'), 'character');
    appState.episodes = await applyEdits(await fetchData('episode'), 'episode');
    renderCharacters(appState.characters);
    renderEpisodes(appState.episodes);
}

// Combina los datos de la API con las ediciones locales hechas por el usuario[cite: 3]
function applyEdits(data, type) {
    const edits = Storage.getEdits(type);
    return data.map(item => edits[item.id] ? { ...item, ...edits[item.id] } : item);
}

/* --- RENDERIZADO Y BUSCADOR DE PERSONAJES --- */
function renderCharacters(data) {
    const tbody = document.getElementById('charBody');
    tbody.innerHTML = data.map(char => `
        <tr>
            <td data-label="ID">${char.id}</td>
            <td data-label="Nombre" contenteditable="true" onblur="saveEdit('character', ${char.id}, 'name', this.innerText)">${char.name}</td>
            <td data-label="Especie">${char.species}</td>
            <td data-label="Género">${char.gender}</td>
            <td data-label="Acciones">
                <!-- Aquí está la magia: enviamos el ID por la URL a la página de detalles -->
                <button onclick="window.location.href='character.html?id=${char.id}'">Ver Detalle</button>
            </td>
        </tr>
    `).join('');
}

/* --- RENDERIZADO Y BUSCADOR DE EPISODIOS --- */
function renderEpisodes(data) {
    const tbody = document.getElementById('epBody');
    tbody.innerHTML = data.map(ep => `
        <tr>
            <td data-label="ID">${ep.id}</td>
            <td data-label="Nombre" contenteditable="true" onblur="saveEdit('episode', ${ep.id}, 'name', this.innerText)">${ep.name}</td>
            <td data-label="Emisión">${ep.air_date}</td>
            <td data-label="Código">${ep.episode}</td>
            <td data-label="Acciones">
                <!-- Redirección a la página del episodio -->
                <button onclick="window.location.href='episode.html?id=${ep.id}'">Ver Detalle</button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('searchChar').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = appState.characters.filter(c => c.name.toLowerCase().includes(term));
    renderCharacters(filtered);
});

document.getElementById('searchEp').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = appState.episodes.filter(ep => ep.name.toLowerCase().includes(term));
    renderEpisodes(filtered);
});

/* --- LÓGICA COMPARTIDA (ORDENAMIENTO, EDICIÓN Y NAVEGACIÓN) --- */
function sortData(type, key) {
    appState.sortOrder[type] *= -1; // Alternar entre ASC y DESC
    const order = appState.sortOrder[type];
    
    appState[type].sort((a, b) => {
        if (a[key] < b[key]) return -1 * order;
        if (a[key] > b[key]) return 1 * order;
        return 0;
    });

    type === 'characters' ? renderCharacters(appState[type]) : renderEpisodes(appState[type]);
}

function saveEdit(type, id, field, value) {
    Storage.saveEdit(type, id, { [field]: value });
    console.log(`Guardado localmente: ${type} ${id} -> ${field}: ${value}`);
}

function showSection(section) {
    document.getElementById('characters-section').classList.add('hidden');
    document.getElementById('episodes-section').classList.add('hidden');
    document.getElementById(`${section}-section`).classList.remove('hidden');
}

// Configuración del Modo Oscuro (Light/Dark Mode)[cite: 3]
document.getElementById('toggleTheme').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});