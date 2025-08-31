import React from "react";
import "./Wishlist.css";

export default function Wishlist({ wishlist, onRemoveFromWishlist }) {
  return (
    <div className="wishlist">
      <h2>My Wishlist ❤️</h2>
      {wishlist.length === 0 ? (
        <p>No movies added yet!</p>
      ) : (
        <ul>
          {wishlist.map((m) => (
            <li key={m.id} className="wishlist-item">
              <span>{m.title}</span>
              <div className="wishlist-buttons">
                {}
                <button className="watch-btn">▶ Watch</button>

                {}
                <button
                  className="delete-btn"
                  onClick={() => onRemoveFromWishlist(m.id)}
                >
                  ❌ Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
