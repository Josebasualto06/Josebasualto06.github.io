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
    subtitle: 'Ciencia de Datos · Big Data · Machine Learning · IA Explicable · LLMs y RAG',

    // Texto que muestra Google y las redes sociales al compartir el link.
    description: 'Portafolio de José Basualto, Ingeniero Civil en Ciencia de Datos (PUCV): big data, machine learning, IA explicable, LLMs, RAG y optimización.',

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
            'Me dedico a la ciencia de datos y al machine learning aplicados a problemas reales, con foco en IA explicable, LLMs y sistemas RAG. ' +
            'Trabajo con Python y SQL para procesar bases de datos grandes, entrenar y evaluar modelos con rigor estadístico, ' +
            'y explicar sus resultados de forma que otras personas puedan usarlos para decidir.' +
            '\n\n' +
            'Por ejemplo, en mi proyecto de título desarrollé un modelo que predice lesiones por presión sacra en adultos mayores hospitalizados en UCI, ' +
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
        { title: 'Lenguajes', items: ['Python', 'SQL', 'R', 'TypeScript', 'AMPL'] },
        { title: 'Ciencia de Datos y Estadística', items: ['Análisis exploratorio de datos', 'Feature engineering', 'Estadística avanzada', 'Series de tiempo', 'Pruebas de hipótesis', 'Bootstrap e intervalos de confianza', 'Validación cruzada', 'Evaluación estadística de modelos'] },
        { title: 'Machine Learning e IA Explicable', items: ['Scikit-learn', 'XGBoost', 'Random Forest', 'Regresión logística', 'Clustering (K-Means)', 'PCA', 'GridSearchCV', 'SHAP e interpretabilidad', 'Calibración de modelos'] },
        { title: 'Deep Learning y Redes Neuronales', items: ['PyTorch', 'TensorFlow', 'Redes neuronales', 'CNN', 'RNN', 'Redes de atención sobre grafos', 'Aprendizaje por imitación', 'Reinforcement Learning'] },
        { title: 'IA Generativa, LLMs y RAG', items: ['LLMs', 'RAG híbrido', 'Agentes con LLM', 'LangChain', 'Embeddings', 'BM25 y reranking', 'ChromaDB', 'Transformers', 'RAGAS', 'LLMs locales (Ollama)', 'NLP'] },
        { title: 'Datos y Bases de Datos', items: ['Pandas', 'NumPy', 'DuckDB', 'PostgreSQL', 'SQLite', 'Supabase', 'Modelado relacional', 'Pipelines ETL', 'Big Data'] },
        { title: 'Visualización y Dashboards', items: ['Matplotlib', 'Seaborn', 'Plotly', 'Dash', 'Streamlit', 'Dashboards interactivos'] },
        { title: 'Optimización', items: ['Metaheurísticas', 'VNS / VND / ILS', 'Búsqueda tabú', 'Programación lineal y no lineal', 'Optimización combinatoria'] },
        { title: 'Desarrollo y Herramientas', items: ['Git', 'GitHub', 'Docker', 'FastAPI', 'Flask', 'Next.js', 'Vercel', 'Jupyter', 'LaTeX'] }
    ],

    projectsPerPage: 8
};

export default siteConfig;
