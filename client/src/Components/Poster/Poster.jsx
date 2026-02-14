import React, { useState, useEffect } from "react";
import "./Poster.css";
import axios from "axios";
import.meta.env


const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const apiKey = import.meta.env.VITE_MOVIE_DATABASE_API_KEY
const Poster = ({image_query}) => {
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/search/movie",
          {
            params: {
              query: image_query,
              include_adult: false,
              language: "en-US",
              page: 1,
            },
            headers: {
              accept: "application/json",
              Authorization:  `Bearer ${apiKey}`,
            },
          }
        );

        const movie = response.data.results?.[0];

        if (movie?.poster_path) {
          setImage(`${IMAGE_BASE_URL}${movie.poster_path}`);
        }
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching movie:", error);
      }
    };

    fetchMovie();
  }, []);

  return (
    <div>
      {image ? (
        <img className="Poster" src={image} alt="Movie Poster" />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Poster;
