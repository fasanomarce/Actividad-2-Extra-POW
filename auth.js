document.addEventListener('DOMContentLoaded', () => {
    const isAuth = Storage.get('isAuthenticated');
    const currentPath = window.location.pathname;
    
    // Identificar si el usuario está en una página pública (login, registro, recuperar)
    const isPublicPage = currentPath.includes('login.html') || 
                         currentPath.includes('register.html') || 
                         currentPath.includes('recover.html');

    // Lógica de protección
    if (!isAuth && !isPublicPage) {
        // Si NO está autenticado y trata de entrar al sistema, lo mandamos al login
        window.location.href = 'login.html';
    } else if (isAuth && isPublicPage) {
        // Si YA está autenticado y trata de ver el login, lo mandamos directo al sistema
        window.location.href = 'index.html';
    }

    // Arrancar la carga de datos solo si estamos en el index
    if (isAuth && currentPath.includes('index.html')) {
        if (typeof initApp === 'function') initApp();
    }
});

// Lógica para cerrar sesión (Solo existe en index.html)
const btnLogout = document.getElementById('btnLogout');
if (btnLogout) {
    btnLogout.addEventListener('click', () => {
        localStorage.removeItem('isAuthenticated');
        window.location.href = 'login.html';
    });
}