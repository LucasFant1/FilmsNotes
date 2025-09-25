'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import './page.scss';

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}`,
        {
          params: {
            api_key: process.env.NEXT_PUBLIC_TMDB_KEY || '379226b6e438ea8e938cf80c69a707c1',
            language: 'pt-BR',
            append_to_response: 'credits,videos,images,reviews',
          },
        }
      );
      setMovie(response.data);
    } catch (err) {
      console.error('Erro ao buscar detalhes:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ color: "#fff" }}>Carregando...</p>;
  if (!movie) return <p style={{ color: "#fff" }}>Filme não encontrado.</p>;

  return (
    <div className="movie-detail">
      {/* BACKDROP */}
      <div
        className="backdrop"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="overlay">
          <div className="poster">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          </div>
          <div className="info">
            <h1>{movie.title} <span>({movie.release_date?.split('-')[0]})</span></h1>
            <p className="tagline">{movie.tagline}</p>
            <p><strong>Nota:</strong> ⭐ {movie.vote_average.toFixed(1)} / 10</p>
            <p><strong>Duração:</strong> {movie.runtime} min</p>
            <p><strong>Sinopse:</strong> {movie.overview}</p>

            <div className="genres">
              {movie.genres?.map((g: any) => (
                <span key={g.id} className="genre">{g.name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEÇÕES */}
      <div className="sections">
        {/* Elenco */}
        <div className="cast">
          <h2>Elenco</h2>
          <ul>
            {movie.credits?.cast.slice(0, 10).map((actor: any) => (
              <li key={actor.id}>
                {actor.profile_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                    alt={actor.name}
                  />
                ) : (
                  <div className="no-photo">?</div>
                )}
                <p><strong>{actor.name}</strong></p>
                <p>{actor.character}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Trailer */}
        {movie.videos?.results.length > 0 && (
          <div className="trailer">
            <h2>Trailer Oficial</h2>
            <iframe
              width="100%"
              height="480"
              src={`https://www.youtube.com/embed/${movie.videos.results[0].key}`}
              title="Trailer"
              allowFullScreen
            />
          </div>
        )}

        {/* Avaliações */}
        <div className="reviews">
          <h2>Avaliações</h2>
          {movie.reviews?.results.length > 0 ? (
            movie.reviews.results.slice(0, 3).map((review: any) => (
              <div key={review.id} className="review">
                <p><strong>{review.author}</strong></p>
                <p>{review.content.substring(0, 300)}...</p>
              </div>
            ))
          ) : (
            <p>Sem avaliações disponíveis.</p>
          )}
        </div>
      </div>
    </div>
  );
}