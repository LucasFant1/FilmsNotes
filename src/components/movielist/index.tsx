'use client'

import './index.scss';
import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from '../moviecard';
import { Movie } from '@/type/movie';

export default function MovieList(){
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        getMovies();
    }, []);

    const getMovies = () => {
        axios({
            method: 'get',
            url: 'https://api.themoviedb.org/3/discover/movie',
            params: {
                api_key: '379226b6e438ea8e938cf80c69a707c1',
                language: 'pt-BR'
            }
        }).then(response => {
            setMovies(response.data.results);
        })
    }

    return(
        <ul className='list' >
            {movies.map((movie) => 
                <MovieCard 
                    key={movie.id}
                    movie={movie}
                />
            )}
        </ul>
    )
}