export default function StagiaireCard({ nom, filiere, niveau }) {
  return (
    <article className="carte">
      <h2>{nom}</h2>

      <p>
        <strong>Filière :</strong> {filiere}
      </p>

      <p>
        <strong>Niveau :</strong> {niveau}
      </p>
    </article>
  );
}