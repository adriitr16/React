import './App.css';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import MovieList from './components/MovieList';
import { movies } from './data/movies';

// tsx -- la x es porque en react usamos JSX !== javascript

/*1.- Solo puede haber un padre
 *2.- Class se escribe como className
 *3.- Las {} meten una expresion de TypeScript dentro de JSX
 *4.- Todas las etiquetas se cierran <img /> <br />
 *5.- Los componentes siempre van en mayuscula <Header /> no se puede en minuscula
 *6.- Todos los atributos de los componentes van en camelCase : onCLick, htmlFor, tabIndex
 */

function App() {
  return (
    <div className='min-h-screen bg-slate-50'>

      <Header title="Cartelera de Peliculas DAW" subtitle='Pelis de la semana' />

      <MovieList movies={movies} />
    </div>
  );
}

export default App;
