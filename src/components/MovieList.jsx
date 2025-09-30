import SingleMovie from './SingleMovie';

export default function MovieList({ movies = [] }) {
  return (
    <section className="columns">
      {movies.map((m) => (
        <SingleMovie key={m.id} movie={m} />
      ))}
    </section>
  );
}
