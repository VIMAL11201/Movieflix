import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import Wishlist from "./components/Wishlist";
import moviesData from "./data/movies";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Load movies on mount
  useEffect(() => {
    setMovies(moviesData);
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const handleAddToWishlist = (movie) => {
    if (!wishlist.find((m) => m.id === movie.id)) {
      setWishlist([...wishlist, movie]);
    }
  };

  // Filter by search
  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  // Remove movie from wishlist
const handleRemoveFromWishlist = (id) => {
  setWishlist(wishlist.filter((m) => m.id !== id));
};

  return (
    <div className="app">
      <Header setSearch={setSearch} />
      <MovieList movies={filteredMovies} onAddToWishlist={handleAddToWishlist} />
      <Wishlist wishlist={wishlist} onRemoveFromWishlist={handleRemoveFromWishlist} />

     
    </div>
  );
}
