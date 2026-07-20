document.addEventListener('DOMContentLoaded', async () => {
    // Extraer el ID de la URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const path = window.location.pathname;

    if (!id) {
        alert("ID no proporcionado");
        window.location.href = 'index.html';
        return;
    }

    if (path.includes('character.html')) {
        await loadCharacter(id);
    } else if (path.includes('episode.html')) {
        await loadEpisode(id);
    }
});

async function loadCharacter(id) {
    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
        let charData = await response.json();
        
        // Aplicar ediciones locales si existen para este personaje
        const localEdits = Storage.getEdits('character');
        if (localEdits && localEdits[id]) {
            charData = { ...charData, ...localEdits[id] };
        }

        // Inyectar imagen
        document.getElementById('image-container').innerHTML = `
            <img src="${charData.image}" class="profile-image">
        `;

        // Poblar campos
        document.getElementById('char-id').value = charData.id;
        document.getElementById('char-name').value = charData.name;
        document.getElementById('char-species').value = charData.species;
        document.getElementById('char-gender').value = charData.gender;
        document.getElementById('char-status').value = charData.status;

    } catch (error) {
        console.error("Error:", error);
    }
}

// Lógica de guardado para personajes
const editCharForm = document.getElementById('editCharacterForm');
if (editCharForm) {
    editCharForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('char-id').value;
        const newData = {
            name: document.getElementById('char-name').value,
            species: document.getElementById('char-species').value,
            gender: document.getElementById('char-gender').value,
            status: document.getElementById('char-status').value
        };

        // Guardar usando el módulo Storage existente
        Storage.saveEdit('character', id, newData);
        
        alert('¡Personaje actualizado correctamente!');
        window.location.href = 'index.html';
    });
}

async function loadEpisode(id) {
    try {
        // Fetch directo para el episodio
        const response = await fetch(`https://rickandmortyapi.com/api/episode/${id}`);
        let episodeData = await response.json();
        
        // Aplicar ediciones locales si existen (de tu funcionalidad de guardado)
        const localEdits = Storage.getEdits('episode');
        if (localEdits && localEdits[id]) {
            episodeData = { ...episodeData, ...localEdits[id] };
        }

        // Llenar el formulario con los datos actuales
        document.getElementById('ep-id').value = episodeData.id;
        document.getElementById('ep-name').value = episodeData.name;
        document.getElementById('ep-date').value = episodeData.air_date;
        document.getElementById('ep-code').value = episodeData.episode;
        document.getElementById('ep-title').innerText = `Episodio: ${episodeData.episode}`;
    } catch (error) {
        console.error("Error al cargar el episodio:", error);
    }
}