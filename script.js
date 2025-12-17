document.addEventListener('DOMContentLoaded', () => {
    
    // Configuración del Menú Hamburguesa
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

});

// Función global para cambiar de "página"
function showPage(pageId) {
    // 1. Quitar clase active de todas las secciones
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active-section');
    });

    // 2. Quitar clase active de todos los links del menú
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 3. Activar la nueva sección objetivo
    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active-section');
    }
    
    // 4. Activar el link correspondiente en el menú (iluminarlo)
    // Buscamos el link que tenga el onclick apuntando a esta página
    const activeLink = document.querySelector(`.nav-link[onclick="showPage('${pageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // 5. Cerrar menú móvil si está abierto (UX)
    const navMenu = document.getElementById('nav-menu');
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
    
    // 6. Hacer scroll arriba suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });
}