import { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext(null);

// Favorites live in memory only, so they reset when the app closes.
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const isFavorite = (id) => favorites.some((meal) => meal.idMeal === id);

  const toggleFavorite = (meal) => {
    setFavorites((current) =>
      current.some((item) => item.idMeal === meal.idMeal)
        ? current.filter((item) => item.idMeal !== meal.idMeal)
        : [...current, meal]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
