// Funcionalidad del sistema
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const loginScreen = document.getElementById('login-screen');
const appContainer = document.getElementById('app-container');

// Crear y configurar Overlay si aún no existe
let sidebarOverlay = document.getElementById('sidebar-overlay');
if (!sidebarOverlay && sidebar) {
    sidebarOverlay = document.createElement('div');
    sidebarOverlay.id = 'sidebar-overlay';
    sidebarOverlay.className = 'absolute inset-0 bg-black/50 md:hidden z-10 hidden';
    sidebar.prepend(sidebarOverlay);
}

// Función para cambiar de vista (Dashboard, Pedidos, etc.)
function showView(view) {
    // Desactivar todos los botones del sidebar y ocultar secciones
    document.querySelectorAll('.sidebar-item').forEach(btn => {
        btn.classList.remove('bg-gray-100', 'text-gray-900', 'font-medium');
        btn.classList.add('text-gray-600', 'hover:text-gray-900');
        btn.setAttribute('aria-pressed', 'false');
    });
    document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));

    // Activar el botón y mostrar la sección correcta
    const activeBtn = document.querySelector(`.sidebar-item[data-view="${view}"]`);
    const activeSection = document.getElementById(view + 'View');
    const viewTitle = activeSection ? activeSection.getAttribute('data-title') : 'Sistema de Gestión';

    if (activeBtn) {
        activeBtn.classList.add('bg-gray-100', 'text-gray-900', 'font-medium');
        activeBtn.classList.remove('text-gray-600', 'hover:text-gray-900');
        activeBtn.setAttribute('aria-pressed', 'true');
    }
    if (activeSection) activeSection.classList.remove('hidden');

    // Actualizar el título en la barra superior
    document.getElementById('currentViewTitle').textContent = viewTitle;

    // Ocultar sidebar en móvil después de la selección
    if (window.innerWidth < 768) {
        toggleSidebar(false);
    }
}

// Función para mostrar/ocultar el Sidebar en móvil
function toggleSidebar(isVisible) {
    if (!sidebar) return;
    if (isVisible === undefined) {
        isVisible = sidebar.classList.contains('hidden-on-mobile');
    }

    if (isVisible) {
        sidebar.classList.remove('hidden-on-mobile');
        sidebar.classList.add('visible-on-mobile');
        if(sidebarOverlay) sidebarOverlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('hidden-on-mobile');
        sidebar.classList.remove('visible-on-mobile');
        if(sidebarOverlay) sidebarOverlay.classList.add('hidden');
    }
}

// FUNCIÓN CLAVE: SIMULACIÓN DE INICIO DE SESIÓN
window.simulateLogin = function() {
    // En una aplicación real, aquí validarías las credenciales con el servidor.

    // Simulamos el éxito:
    if (loginScreen && appContainer) {
        loginScreen.classList.add('hidden');
        appContainer.classList.remove('hidden');
        
        // Una vez dentro, inicializar la vista del dashboard
        showView('dashboard');
        
        // Actualizar la fecha
        document.getElementById('dateNow').textContent = new Date().toLocaleDateString('es-NI', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
        });
    }
    return false;
}


// Inicialización y Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // 1. Manejo de Clics en el Sidebar
    document.querySelectorAll('[data-view]').forEach(btn => {
        btn.addEventListener('click', () => {
            showView(btn.getAttribute('data-view'));
        });
    });

    // 2. Manejo del Botón de Menú (Móvil)
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            toggleSidebar();
        });
    }

    // 3. Manejo del Overlay (para cerrar en móvil al hacer clic fuera)
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
             toggleSidebar(false);
        });
    }

    // 4. Demostración de opciones de usuario
    if (document.getElementById('userMenuToggle')) {
        document.getElementById('userMenuToggle').addEventListener('click', () => {
            alert('Menú de usuario (aquí iría el botón de Cerrar Sesión)');
        });
    }
    
    // 5. Toggle de Contraseña
    const passwordInput = document.getElementById('password');
    const toggleButton = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (toggleButton && passwordInput) {
        toggleButton.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Cambiar el icono del ojo
            if (type === 'text') {
                eyeIcon.setAttribute('data-lucide', 'eye-off');
            } else {
                eyeIcon.setAttribute('data-lucide', 'eye');
            }
            // Re-renderizar los iconos de Lucide
            if (window.createIcons) {
                window.createIcons({ icons: { 'eye-off': 'eye-off', 'eye': 'eye' } });
            }
        });
    }
});