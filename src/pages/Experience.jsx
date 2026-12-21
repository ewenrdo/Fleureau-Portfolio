import React from 'react';
import NavBar from '../assets/components/NavBar';

export const EXPERIENCE = [
    {
        "label": "PR Consultant",
        "compagny": "Open2Europe",
        "from": "Sept. 2026",
        "to": "Aujourd'hui",
        "description": "Gestion et accompagnement des relations presse pour un portefeuille de 10 clients internationaux (France, Royaume-Uni, Suède).",
        "details": "Gestion et accompagnement des relations presse pour un portefeuille de 10 clients internationaux (Royaume-Uni, Suède, Taïwan, Singapour, Chine):\nConception et rédaction des supports de presse: Communiqués, Media Alerts, Pitches, Tribunes et contenus SEO,\nGestion des bases de données médias et influenceurs internationaux,\nRelances auprès des journalistes, blogueurs et influenceurs,\n- Accompagnement média sur les grands salons tech mondiaux (CES, IFA, MWC,etc.),\nEnvoi presse (gifting, test produit),\nOrganisation logistique et média d'événements presse,\n- Veille quotidienne des marchés clients,\n- Suivi et analyse des retombées médiatiques à l'international.",
    },
    {
        "label": "Assistante communication commerciale",
        "compagny": "ISCOM Paris",
        "from": "Mars 2025",
        "to": "Août 2026",
        "description": "Prospection et création de relations, organisation d'événements, aménagement des espaces et coordination.",
        "details": "A la suite d'un stage au service communication, la directrice de ce même service m'a donné la possibilité de poursuivre mon contrat en tant qu'intérimaire. J'ai donc comme mission :\nProspection et création de relations\nPréparation et organisation d'événements\nAménagement et rangements des espaces de travails\nAssistance dans la coordination des événements",
    },
    {
        "label": "Stagiaire chargée de communication marketing",
        "compagny": "Media Figaro",
        "from": "Oct. 2025",
        "to": "Fév. 2026",
        "description": "Conception d'événements (Bicentenaire), plan de communication, analyse d'audience/CA et supports de communication.",
        "details": "Durant mon stage en tant que chargée de communication marketing chez Media Figaro j'ai eu l'occasion d'expérimenter de nombreuses missions :\nAssistance dans la conception de différents évènements (Bicentenaire du Figaro, évènement interne)\nMise en place d'un plan de communication\nMise à jour et analyse quotidienne des outils de suivi (audience, CA)\n- Veille médiatique quotidienne pour renforcer la pertinence des contenus éditoriaux\nConception des supports de communication avec le graphiste\n- Conception de partenariats avec des marques\nJ'ai également eu l'opportunité de suivre une formation interne dédiée au marketing média: compréhension des audiences, affinités lectorat, reach et enjeux presse.",
    },
    {
        "label": "Stagiaire au service communication",
        "compagny": "ISCOM Paris",
        "from": "Janv. 2025",
        "to": "Mars 2025",
        "description": "Co-organisation de journées portes ouvertes et prospection de futurs étudiants.",
        "details": "Dans ce rôle, j'ai la chance de développer mes compétences en :\n- Prospection et création de relations,\n- Préparation et organisation d'événements,\n- Aménagement et rangements des espaces de travails,\nAssistance à mes supérieurs dans la coordination des pré-événements.",
    },
    {
        "label": "Chargée de communication bénévole",
        "compagny": "Les Petits Doudous",
        "from": "Nov. 2024",
        "to": "Aujourd'hui",
        "description": "Gestion de la communication en ligne et réalisation d'affiches pour l'hôpital Simone Veil.",
        "details": "Gestion de la communication en ligne de l'association.\nRéalisation d'affiches pour l'hôpital Simone Veil.",
    },
    {
        "label": "Bénévole",
        "compagny": "Unissons les Coeurs",
        "from": "Nov. 2023",
        "to": "Déc. 2024",
        "description": "Actions de soutien et animations auprès d'adolescents hospitalisés.",
        "details": "Participation à des actions de soutien.\nAnimation d'activités auprès d'adolescents hospitalisés.",
    },
    {
        "label": "Parlement Européen des Lycéens",
        "compagny": "PEL",
        "from": "Mai 2024",
        "to": "Mai 2024",
        "description": "Simulation d'une session plénière et débats sur des thématiques européennes.",
        "details": "Participation à la simulation d'une session plénière.\nParticipation aux débats autour de thématiques européennes.",
    },
    {
        "label": "Déléguée à la vie associative",
        "compagny": "CSN",
        "from": "Fév. 2023",
        "to": "Août 2024",
        "description": "Organisation et communication autour de projets solidaires.",
        "details": "Création d'événements lycéens (journée de l'engagement, journée pour les\nNégociation de budgets\nCoordination des équipes",
    },
    {
        "label": "Responsable événementiel",
        "compagny": "MDL Lycée Gustave Monod",
        "from": "Nov. 2022",
        "to": "Août 2024",
        "description": "Pilotage des projets et événements de la Maison des Lycéens.",
        "details": "Pilotage des projets de la Maison des Lycéens.\nOrganisation et suivi des événements.",
    }
];


export const DIPLOMAS = [
    {
        "name": "ISCOM Paris",
        "degree": "Bachelor en communication",
        "cursus": "Programme Grande École",
        "year": "En cours"
    },
    {
        "name": "Permis B",
        "degree": "Permis de conduire",
        "cursus": "",
        "year": "2026"
    },
    {
        "name": "TOEIC",
        "degree": "Test of English for International Communication",
        "cursus": "",
        "year": "2025-2027"
    },
    {
        "name": "Lycée Gustave Monod",
        "degree": "Baccalauréat Général",
        "cursus": "Mention Assez Bien",
        "year": "2024"
    }
];

class Experience extends React.Component {
    state = {
        expandedExperience: null,
    };

    componentDidMount() {
        document.title = "Mes expériences - Margaux Fleureau";
    }

    toggleExperience = (index) => {
        this.setState(({ expandedExperience }) => ({
            expandedExperience: expandedExperience === index ? null : index,
        }));
    };

    render() {
        return (
            <div className="experience-container">
                {/* Navigation */}
                <NavBar />

                {/* Section Hero EXPÉRIENCE */}
                <main className="hero-section">
                    <h1 className="page-title"><span className="outline">/</span>EXPERIENCE</h1>
                </main>

                <section className="list-container">
                    {EXPERIENCE.map((exp, index) => {
                        const isExpanded = this.state.expandedExperience === index;
                        const detailsId = `experience-details-${index}`;

                        return (
                            <div key={index} className="list-row">
                                <button
                                    type="button"
                                    className="experience-trigger"
                                    aria-expanded={isExpanded}
                                    aria-controls={detailsId}
                                    onClick={() => this.toggleExperience(index)}
                                >
                                    <div className="row-left">
                                        <h2 className="row-company">{exp.compagny}</h2>
                                        <p className="row-role">{exp.label}</p>
                                        <p className="row-description">{exp.description}</p>
                                    </div>
                                    <div className="row-right">
                                        <span className="row-date">{exp.from} — {exp.to || "Aujourd'hui"}</span>
                                        <span className="accordion-icon" aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                                    </div>
                                </button>
                                {isExpanded && (
                                    <div id={detailsId} className="experience-details">
                                        <p>{exp.details}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </section>

                {/* Section Hero FORMATION */}
                <main className="hero-section spacing-top">
                    <h1 className="page-title"><span className="outline">/</span>FORMATION</h1>
                </main>

                <section className="list-container">
                    {DIPLOMAS.map((diploma, index) => (
                        <div key={index} className="list-row">
                            <div className="row-left">
                                <h2 className="row-company">{diploma.name}</h2>
                                <p className="row-role">{diploma.degree} {diploma.cursus && `• ${diploma.cursus}`}</p>
                            </div>
                            <div className="row-right">
                                <span className="row-date">{diploma.year}</span>
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        );
    }
}

export default Experience;