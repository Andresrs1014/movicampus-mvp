interface PlaceholderViewProps {
  title: string;
  owner: string;
  todo: string[];
}

/** Vista vacía pero navegable, claramente marcada como pendiente de otro integrante. */
export function PlaceholderView({ title, owner, todo }: PlaceholderViewProps) {
  return (
    <section className="placeholder" aria-labelledby="placeholder-title">
      <p className="badge badge--pending">Pendiente · {owner}</p>
      <h1 id="placeholder-title" className="page__title">{title}</h1>
      <p className="page__lead">Esta vista aún no está implementada. Qué debe construirse aquí:</p>
      <ul className="placeholder__list">
        {todo.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
