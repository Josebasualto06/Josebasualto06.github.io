import avatar from '../assets/images/avatar.jpg';
import type { SiteConfig } from '../types';

// =====================================================================
//  ESTE ES EL ARCHIVO PRINCIPAL DE TU SITIO.
//  Casi todo lo que ves en la página de inicio se cambia aquí.
//  Las líneas marcadas con ✏️ son las que conviene que revises.
// =====================================================================

const siteConfig: SiteConfig = {
    // Dirección donde quedará publicado el sitio (no la cambies).
    website: 'https://josebasualto06.github.io',

    // ✏️ Tu foto: reemplaza el archivo src/assets/images/avatar.jpg por una foto tuya
    //    (cuadrada, con el mismo nombre avatar.jpg).
    avatar: {
        src: avatar,
        alt: 'José Basualto'
    },

    // ✏️ Tu nombre y la línea que aparece debajo, junto a la foto.
    title: 'José Basualto',
    subtitle: 'Ciencia de Datos, Machine Learning & IA aplicada a salud',

    // Texto que muestra Google y las redes sociales al compartir el link.
    description: 'Portafolio de José Basualto: ciencia de datos, machine learning e IA aplicada a problemas reales de salud.',

    // Menú superior.
    headerNavLinks: [
        { text: 'Inicio', href: '/' },
        { text: 'Proyectos', href: '/projects' },
        { text: 'Contacto', href: '/contact' }
    ],

    footerNavLinks: [],

    // Links del pie de página.
    socialLinks: [
        { text: 'GitHub', href: 'https://github.com/Josebasualto06' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/josebasualto06/' }
    ],

    // Sección principal de la portada.
    // Para separar párrafos deja una línea en blanco (\n\n).
    // Los links se escriben así: [texto](https://direccion.com)
    hero: {
        title: 'Hola, soy José Basualto',
        text:
            'Soy egresado de Ingeniería Civil en Ciencia de Datos de la Pontificia Universidad Católica de Valparaíso (PUCV) y Licenciado en Ciencias de la Ingeniería. ' +
            'Me dedico a la ciencia de datos y al machine learning aplicados a problemas reales, con especial interés en salud. ' +
            'Trabajo con Python y SQL para construir cohortes a partir de bases de datos clínicas grandes, entrenar y evaluar modelos con rigor estadístico, ' +
            'y explicar sus resultados de forma que otras personas puedan usarlos para decidir.' +
            '\n\n' +
            'En mi proyecto de título desarrollé un modelo que predice lesiones por presión sacra en adultos mayores hospitalizados en UCI, ' +
            'usando la base de datos MIMIC-IV, y una capa que traduce las explicaciones del modelo (SHAP) a lenguaje natural con un modelo de lenguaje que corre de forma local.' +
            '\n\n' +
            'Revisa mis proyectos en [GitHub](https://github.com/Josebasualto06) o escríbeme desde la página de [contacto](/contact).',
        actions: [
            { text: 'Ver Proyectos', href: '/projects' },
            { text: 'Contacto', href: '/contact' }
        ]
    },

    // ✏️ Habilidades: agrega, quita o mueve lo que quieras.
    skills: [
        { title: 'Lenguajes y Bases de Datos', items: ['Python', 'SQL', 'DuckDB'] },
        { title: 'Análisis y Visualización', items: ['Pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Jupyter'] },
        { title: 'Machine Learning', items: ['Scikit-learn', 'XGBoost', 'SHAP', 'Validación cruzada', 'Calibración de modelos'] },
        { title: 'IA Generativa', items: ['Ollama', 'LLM locales (Gemma 3)', 'Diseño de prompts'] },
        { title: 'Optimización', items: ['Búsqueda tabú', 'Metaheurísticas'] },
        { title: 'Herramientas', items: ['Git', 'GitHub', 'LaTeX'] }
    ],

    projectsPerPage: 8
};

export default siteConfig;
