import React, { useCallback, useState } from "react";
import MovieList from "./components/MovieList";
import MovieForm from "./components/MovieForm";
import { movieData as initialMovies } from "./movie-data";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [showForms, setShowForms] = useState(false);

  const toggleForms = useCallback(() => {
    setShowForms((v) => !v);
  }, []);

  const saveChanges = useCallback((updatedMovie) => {
    const { index, ...movieData } = updatedMovie;
    setMovies((prev) => {
      const next = [...prev];
      next[index] = movieData;
      return next;
    });
  }, []);

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="container">
          <div className="header-row">
            <h1 className="title is-1">Movie Database</h1>
            <div className="header-actions">
              <button
                className="button is-primary toggle-forms"
                onClick={toggleForms}
                aria-pressed={showForms}
              >
                {showForms ? "Hide" : "Show"} Edit Forms
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`full-layout ${showForms ? "with-forms" : ""}`}>
        {/* Movies column */}
        <main className="main-pane">
          <section className="section">
            <MovieList movies={movies} />
          </section>
        </main>

        {/* Forms column */}
        {showForms && (
          <aside className="aside-pane" aria-label="Edit Movies">
            <h2 className="title is-3">Edit Movies</h2>
            {movies.map((movie, index) => (
              <div
                key={movie.id ?? movie.tmdbID ?? `${movie.title}-${index}`}
                className="mb-6"
              >
                <h3 className="title is-5">Edit: {movie.title}</h3>
                <MovieForm movie={movie} index={index} saveChanges={saveChanges} />
              </div>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
}
