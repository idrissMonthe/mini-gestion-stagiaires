import StagiaireCard from "@/components/StagiaireCard";
export default function StagiairesPage() {
  const stagiaires = [
    {
      id: 1,
      nom: "Stagiaire 1",
      filiere: "Développement web",
      niveau: "Niveau 2",
    },
    {
      id: 2,
      nom: "Stagiaire 2",
      filiere: "Génie logiciel",
      niveau: "Niveau 1",
    },
    {
      id: 3,
      nom: "Stagiaire 3",
      filiere: "Développement mobile",
      niveau: "Niveau 2",
    },
    {
        id: 4,
        nom: "Stagiaire 4",
        filiere: "Genie logiciel",
        niveau: "Niveau 3",
    },
    {
        id: 5,
        nom: "Stagiaire 5",
        filiere: "Gestion des projets informatiques",
        niveau: "Niveau 3",
    },
  ];

  return (
    <main>
      <h1>Liste des stagiaires</h1>

      {stagiaires.map((stagiaire) => (
        <StagiaireCard
          key={stagiaire.id}
          nom={stagiaire.nom}
          filiere={stagiaire.filiere}
          niveau={stagiaire.niveau}
        />
      ))}
    </main>
  );
}