// ============================================
// PORTFOLIO - LÓGICA DE RENDERIZADO (SIMPLIFICADA)
// ============================================

/**
 * Datos de los proyectos
 */
const projects = [
    {
        name: 'NickScan',
        description: 'Herramienta para verificar disponibilidad de usernames en múltiples plataformas con enfoque en seguridad y eficiencia.',
        technologies: ['Python', 'AsyncIO', 'APIs'],
        githubUrl: 'https://github.com/Javierbajamar/NickScan'
    },
    {
        name: 'TheDungeon',
        description: 'Juego de rol con sistema de mazmorras procedimentales y arquitectura orientada a sistemas.',
        technologies: ['Java', 'CSS'],
        githubUrl: 'https://github.com/dam-dad/TheDungeon'
    },
    {
        name: 'TPV',
        description: 'Sistema de gestión para tiendas pequeñas con facturación rápida y UX/UI optimizado.',
        technologies: ['Web Technologies'],
        githubUrl: 'https://github.com/Javierbajamar/TPV'
    }
];

/**
 * Renderiza las tarjetas de proyectos dinámicamente
 */
function renderProjects() {
    const container = document.getElementById('projects-container');
    
    if (!container) {
        console.error('❌ Contenedor #projects-container no encontrado');
        return;
    }
    
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        
        // Aplicar estilos directamente para asegurar que funcionen
        card.style.background = 'rgba(255, 255, 255, 0.05)';
        card.style.border = '1px solid rgba(255, 255, 255, 0.1)';
        card.style.borderRadius = '1rem';
        card.style.padding = '1.5rem';
        
        // Contenido de la tarjeta usando template literals limpios
        const content = `
            <h3 class="text-xl font-bold mb-2 text-white">
                ${project.name}
            </h3>
            
            <p style="color: rgba(156, 163, 175, 0.8); font-size: 0.875rem; line-height: 1.5;">
                ${project.description}
            </p>
            
            <!-- Tecnologías -->
            <div style="display: flex; flex-wrap: wrap; gap: 0.25rem; align-items: center; margin-bottom: 1.5rem;">
                ${project.technologies.map(tech => `
                    <span class="tech-tag tech-item">
                        ${tech}
                    </span>
                `).join('')}
            </div>
            
            <!-- Enlace al repositorio (último elemento) -->
            <a href="${project.githubUrl}" 
               target="_blank" 
               class="tech-item repo-link">
                Código
            </a>
        `;
        
        card.innerHTML = content;
        container.appendChild(card);
    });
    
    console.log(`✅ Proyectos renderizados: ${projects.length}`);
}

/**
 * Inicializa la aplicación
 */
function init() {
    // Pequeño delay para permitir que el navegador cargue los recursos
    setTimeout(() => {
        renderProjects();
    }, 100);
}

// Ejecutar inmediatamente
init();