'use client'

import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from '../moviecard';
import { Movie } from '@/type/movie';
import './index.scss';

interface Props {
  title: string;
  endpoint: string; // "popular", "now_playing", "top_rated"
}

export default function MovieSection({ title, endpoint }: Props) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies();
  }, []);

  const getMovies = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${endpoint}`,
        {
          params: {
            api_key: process.env.NEXT_PUBLIC_TMDB_KEY || '379226b6e438ea8e938cf80c69a707c1',
            language: 'pt-BR',
          },
        }
      );
      setMovies(response.data.results);
    } catch (error) {
      console.error('Erro ao buscar filmes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="movie-section">
      <h2>{title}</h2>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <ul className="movie-list">
          {movies.slice(0, 8).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </ul>
      )}
    </section>
  );
}