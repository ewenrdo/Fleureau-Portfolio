import React from 'react';
import NavBar from '../assets/components/NavBar';

export const projectsData = [

    {
        "id": "projet-1",
        "title": "Duracell : Une marque qui dure dans le temps",
        "client": "Projet ISCOM • Duracell",
        "category": "Stratégie",
        "year": "2026",
        "coverImage": "/images/duracell.png",
        "role": "N/A",
        "context": "Travail d'équipe de 7 personnes dans le cadre du projet du semestre.",
        "brief": "Renforcer la position de leader de Duracell dans un marché sensible aux prix, augmenter sa part de marché et redonner de la désirabilité à la marque auprès des 25-45 ans grâce à un concept complotiste et humoristique autour du lapin.",
        "presentationUrl": "/slides/duracell.pdf"
    },
    {
        "id": "projet-2",
        "title": "Rewave • Planche à voile en plastique marin recyclé",
        "client": "Projet ISCOM • The North Face",
        "category": "Stratégie",
        "year": "2026",
        "coverImage": "/images/tnf.png",
        "role": "N/A",
        "context": "Travail d'équipe de 5 personnes sur le développement d'un concept de produit éco-responsable.",
        "brief": "Concevoir et lancer Rewave, une planche à voile intégralement fabriquée à partir de plastique marin recyclé, en déployant un marketing-mix complet (produit, prix, distribution, communication) alliant performance et engagement écologique.",
        "presentationUrl": "/slides/tnf.pdf"
    },
    {
        "id": "projet-3",
        "title": "Métro, Boulot, Jaby",
        "client": "Au Café Jaby • Paris 15e",
        "category": "Événementiel",
        "additionalCategories": ["Communication 360"],
        "year": "2026",
        "coverImage": "/images/cafe-jaby.png",
        "role": "N/A",
        "context": "Travail d'équipe de 5 personnes sur 4 mois dans le cadre d'un module de conduite de projet.",
        "brief": "Repenser le design des menus, imaginer des événements et relancer la communication digitale du bistrot afin de se démarquer de la concurrence locale et fidéliser davantage les 25-35 ans, tout en conservant le logo.",
        "presentationUrl": "/slides/cafe-jaby.pdf"
    },
    {
        "id": "projet-4",
        "title": "Prévention contre l'isolement des personnes âgées",
        "client": "Mairie de l'Île-aux-Moines",
        "category": "Événementiel",
        "additionalCategories": ["Création"],
        "year": "2026",
        "coverImage": "/images/mairie-ile-au-moines.png",
        "role": "N/A",
        "context": "Travail d'équipe de 4 personnes dans le cadre d'une collaboration réelle avec la mairie de l'Île-aux-Moines.",
        "brief": "Concevoir une campagne d'affichage estivale et des supports événementiels (Crêpe party, Festival du Conte de Baden) pour sensibiliser à l'isolement des seniors sur une île comptant près de 55 % de personnes âgées.",
        "presentationUrl": "/slides/mairie-ile-au-moines.pdf"
    },
    {
        "id": "projet-5",
        "title": "Air France & le Patrimoine • Re'vivre",
        "client": "Projet ISCOM • Air France",
        "category": "Stratégie",
        "year": "2026",
        "coverImage": "/images/airfrance.png",
        "role": "N/A",
        "context": "Travail d'équipe de 7 personnes sur un an avec un budget de 1M d'euros.",
        "brief": "Capitaliser sur le patrimoine d'Air France grâce à une stratégie de communication à 360° moderne et digitale (notamment via l'Atelier des Lumières et le Pass Culture) pour séduire les 18-25 ans tout en respectant la charte graphique.",
        "presentationUrl": "/slides/airfrance.pdf"
    }
]

const getProjectCategories = (project) => [project.category, ...(project.additionalCategories || [])];

class Projects extends React.Component {
    state = {
        selectedCategory: 'Tous',
        activeProject: null
    };

    componentDidMount() {
        document.title = "Projets — Margaux Fleureau";
    }

    handleCategoryChange = (category) => {
        this.setState({ selectedCategory: category });
    };

    openProject = (project) => {
        this.setState({ activeProject: project });
        document.body.style.overflow = 'hidden'; // Bloque le scroll arrière
    };

    closeProject = () => {
        this.setState({ activeProject: null });
        document.body.style.overflow = 'auto';
    };

    render() {
        const { selectedCategory, activeProject } = this.state;
        const categories = ['Tous', 'Stratégie', 'Événementiel', 'Communication 360', 'Création'];

        const data = projectsData || [];

        const filteredProjects = selectedCategory === 'Tous'
            ? data
            : data.filter(p => getProjectCategories(p).includes(selectedCategory));
        const presentationHref = activeProject?.presentationUrl.toLowerCase().endsWith('.pdf')
            ? `${activeProject.presentationUrl}#toolbar=0&navpanes=0&scrollbar=0`
            : activeProject?.presentationUrl;

        return (
            <div className="projects-container">
                <NavBar />

                <main className="hero-section">
                    <h1 className="page-title"><span className="outline">/</span>PROJETS</h1>
                </main>

                <section className="projects-content">
                    {/* Filtres par catégorie */}
                    <div className="category-filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => this.handleCategoryChange(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grille de projets */}
                    <div className="projects-grid">
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id || project.slug}
                                className="project-card"
                                onClick={() => this.openProject(project)}
                            >
                                <div className="project-image-wrapper">
                                    <img
                                        src={process.env.PUBLIC_URL + project.coverImage}
                                        alt={project.title}
                                        draggable="false"
                                    />
                                    <span className="project-badge">{getProjectCategories(project).join(' • ')}</span>
                                </div>
                                <div className="project-info">
                                    <div className="project-header-row">
                                        <h3 className="project-title">{project.title}</h3>
                                        <span className="project-year">{project.year}</span>
                                    </div>
                                    <p className="project-client">{project.client}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Drawer du projet sélectionné */}
                {activeProject && (
                    <div className="modal-overlay" onClick={this.closeProject}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <button className="modal-close" onClick={this.closeProject}>✕</button>

                            <header className="modal-header">
                                <span className="modal-category">{getProjectCategories(activeProject).join(' • ')} • {activeProject.year}</span>
                                <h2 className="modal-title">{activeProject.title}</h2>
                                <p className="modal-client">{activeProject.client}</p>
                            </header>

                            <div className="modal-meta-grid">
                                <div className="meta-item">
                                    <span className="meta-label">Mon Rôle</span>
                                    <span className="meta-value">{activeProject.role}</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">Cadre</span>
                                    <span className="meta-value">{activeProject.context}</span>
                                </div>
                            </div>

                            <div className="modal-section">
                                <h4 className="section-subtitle">Le Brief</h4>
                                <p className="section-text">{activeProject.brief}</p>
                            </div>

                            <div className="modal-section">
                                <a
                                    className="presentation-link"
                                    href={presentationHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Voir la présentation
                                    <svg aria-hidden="true" viewBox="0 0 20 20">
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default Projects;