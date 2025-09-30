import { useState } from 'react';

export default function MovieForm({ index, movie, saveChanges }) {
  const [form, setForm] = useState({
    title: movie.title ?? '',
    tagline: movie.tagline ?? '',
    runtime: movie.runtime ?? 0,
    tmdbID: movie.tmdbID ?? '',
    poster: movie.poster ?? ''
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: name === 'runtime' ? Number(value) : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    saveChanges({ index, ...form });
  };

  return (
    <form className="box" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label className="label">Title</label>
          <div className="control"><input className="input" name="title" value={form.title} onChange={onChange} /></div>
        </div>
        <div className="field">
          <label className="label">Runtime (min)</label>
          <div className="control"><input className="input" type="number" name="runtime" value={form.runtime} onChange={onChange} /></div>
        </div>
      </div>
      <div className="field">
        <label className="label">Tagline</label>
        <div className="control"><textarea className="textarea" name="tagline" value={form.tagline} onChange={onChange} /></div>
      </div>
      <div className="form-row">
        <div className="field">
          <label className="label">TMDB ID</label>
          <div className="control"><input className="input" name="tmdbID" value={form.tmdbID} onChange={onChange} /></div>
        </div>
        <div className="field">
          <label className="label">Poster path (/abc.jpg)</label>
          <div className="control"><input className="input" name="poster" value={form.poster} onChange={onChange} /></div>
        </div>
      </div>
      <button className="button is-primary" type="submit">Save</button>
    </form>
  );
}
