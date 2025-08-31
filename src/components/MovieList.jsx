import React from "react";
import "./MovieList.css";

export default function MovieList({ movies, onAddToWishlist }) {
  return (
    <div className="movies">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>
          <div className="buttons">
            <button>▶ Watch</button>
           <button
  onClick={() => onAddToWishlist(movie)}
  className="wishlist-btn"
>
  Wishlist ❤️
</button>

          </div>
        </div>
      ))}
    </div>
  );
}
