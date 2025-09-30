export default function MovieLink ({ tmdbID }) {
  return (
    <a 
      className="button card-footer-item" 
      href={`https://www.themoviedb.org/movie/${tmdbID}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src="src\assets\tmdb.svg" width="30" alt="TMDB" />
    </a>
  );
};

