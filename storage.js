const Storage = {
    save: (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    },
    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    // Guarda ediciones locales que sobreescriben la API
    saveEdit: (type, id, newData) => {
        const edits = Storage.get(`${type}_edits`) || {};
        edits[id] = { ...edits[id], ...newData };
        Storage.save(`${type}_edits`, edits);
    },
    getEdits: (type) => Storage.get(`${type}_edits`) || {}
};