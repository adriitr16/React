import type { Movie } from "../types/movies";

type MovieCardProps = {
  movie: Movie;
};

function MovieCard({ movie }: MovieCardProps) {
  const isTop = movie.rating >= 8;

  return (

    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">

      <img className="mv-3 h-60 rounded-lg object-cover" src="https://m.media-amazon.com/images/M/MV5BZjA1YTlhYTItODFiNC00YzFiLWE4ZTItYzUyMmZmNjEyMjRlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" />

      <h2 className="text-lg font-semibold etxt-slate-900">{movie.title}</h2>
      <p className="text-sm text-slate-500"> {movie.year} - {movie.minutes} - {movie.genre} </p>
      <p className="mt-3 text-2xl font-bold text-indigo-700">{movie.rating}</p>
      {
        isTop && (
          <span className="mt-2 inline-block rounded-full bg-amber-200 px-3 py-1 text-xs font-medium text-amber-800"> Recomendada</span>
        )
      }
    </article>

  );
}

export default MovieCard;
