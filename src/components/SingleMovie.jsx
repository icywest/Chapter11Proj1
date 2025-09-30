import MovieLink from './MovieLink';
const img = (p) => `https://image.tmdb.org/t/p/w300${p}`;

export default function SingleMovie({ movie }) {
  const { title, tagline, poster, runtime, tmdbID } = movie;
  return (
    <article className="card">
      <div className="card-image">
        <img src={img(poster)} alt={title} />
      </div>
      <div className="card-content">
        <h3 className="title is-5">{title} <span style={{opacity:.6}}>({runtime} min)</span></h3>
        <p className="subtitle">{tagline}</p>
      </div>
      <footer className="card-footer">
        <MovieLink tmdbID={tmdbID} />
      </footer>
    </article>
  );
}
