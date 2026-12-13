interface PlaceholderViewProps {
  title: string;
  features: string[];
}

/** Vista navegable de una funcionalidad planeada para una próxima versión. */
export function PlaceholderView({ title, features }: PlaceholderViewProps) {
  return (
    <section className="placeholder" aria-labelledby="placeholder-title">
      <p className="badge badge--pending">Próxima versión</p>
      <h1 id="placeholder-title" className="page__title">{title}</h1>
      <p className="page__lead">Esta funcionalidad no hace parte de este MVP. En una próxima versión incluirá:</p>
      <ul className="placeholder__list">
        {features.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
