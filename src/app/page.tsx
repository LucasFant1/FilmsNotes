import MovieList from "@/components/movielist";
import MovieSection from "@/components/MovieSection/moviesection";
import Rodape from "@/components/footer";

export default function Home() {
  return (
    <div>
      <MovieSection title="O que ver a seguir?" endpoint="popular" />
      <MovieSection title="Principais lançamentos" endpoint="now_playing" />
      <MovieSection title="Show de críticas" endpoint="top_rated" />
      <h2 style={{ color: "#fff", padding: "5px 5px 5px 53px"}}>Conheça todos</h2>
      <MovieList />
      <Rodape />
    </div>
  );
}
