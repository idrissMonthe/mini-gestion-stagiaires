import Link from "next/link";
export default function Home() {
 const nombreStagiaires = 7;
 const presents = 7;
 const projets = 3;
 return (
 <main>
 <header className="hero">
 <p className="sur-titre">Mini-projet Next.js</p>
 <h1>Gestion des stagiaires KIROVA</h1>
 <p>Tableau de bord de suivi des stagiaires</p>
 </header>
 <section className="panel">
 <h2>Statistiques</h2>
 <div className="statistiques">
 <article className="carte">
 <h3>Stagiaires</h3>
 <p>{nombreStagiaires}</p>
 </article>
 <article className="carte">
 <h3>Présents aujourd’hui</h3>
 <p>{presents}</p>
 </article>
 <article className="carte">
 <h3>Projets</h3>
 <p>{projets}</p>
 </article>
 </div>
 </section>
 <section className="panel">
 <h2>Activités prévues</h2>
 <ul className="activites">
 <li> Creation d'une route components</li>
 <li>Apprentissage de Git et GitHub</li>
 <li>Introduction à Next.js</li>
 <li>Création du projet de gestion des stagiaires</li>
 <li>Préparation du cahier des charges</li>
 </ul>
 </section>
    <Link className="lien" href="/stagiaires">
         Voir les stagiaires
    </Link>
 <footer className="pied-page">
 Stage académique KIROVA - 2026 / Monthe Ahmed Idriss Adam
 </footer>
 </main>
 );
}