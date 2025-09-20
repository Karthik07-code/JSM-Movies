import { useEffect, useLayoutEffect, useState } from "react";
import "./App.css";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MoviesCard from "./components/MoviesCard";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
function App() {
  const [searchTerm, setSearchterm] = useState("");
  const [errormsg, setErrormsg] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovies = async () => {
    setIsLoading(true);
    setErrormsg("");

    try {
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Error In Fetching Rseponse");
      }

      const data = await response.json();

      if (!data.results) {
        setErrormsg(data.Error || "Failed to Fetch Movies");
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
      console.log(data.results);
      
    } catch (error) {
      console.error(`Error Occurred : ${error}`);
      setErrormsg("Can't Load Movies, Try Later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <>
      <main className="pattern">
        <div className="wrapper">
          <header>
            <img src="./hero.png" alt="Hero-Banner" />
            <h1>
              Find <span className="text-gradient"> Movies</span> without Hustle
            </h1>
            <Search search={searchTerm} setSearch={setSearchterm} />
          </header>
          <section className="all-movies mt-10">
            <h2>All Movies</h2>

            {isLoading ? (
              <Spinner />
            ) : errormsg ? (
              <p className="text-red-600">{errormsg}</p>
            ) : (
              <ul>
                {movieList.map((movie) => (
                  <MoviesCard key={movie.id} movie={movie} />
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
