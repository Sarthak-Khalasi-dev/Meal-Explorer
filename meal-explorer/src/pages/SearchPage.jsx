import React, { useState, useEffect } from 'react';
import MealCard from '../components/MealCard';
import './SearchPage.css';

function SearchPage({ isLiked, onToggleLike }) {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchByLetter = async (letter = 'a') => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
      const data = await res.json();
      setMeals(data.meals || []);
    } catch {
      setError('Failed to fetch meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchByName = async (name) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`);
      const data = await res.json();
      setMeals(data.meals || []);
      if (!data.meals) setError(`No meals found for "${name}".`);
    } catch {
      setError('Failed to fetch meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchByLetter('a');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchByName(query.trim());
    }
  };

  const handleLetterFilter = (letter) => {
    setQuery('');
    fetchByLetter(letter);
  };

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');

  return (
    <div className="search-page">
      <div className="search-hero">
        <h1>Discover <span className="accent">Delicious</span> Meals</h1>
        <p>Search thousands of recipes from around the world</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a meal... e.g. Chicken Tikka"
            className="search-input"
          />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </div>

      <div className="letter-filter">
        {alphabet.map((letter) => (
          <button
            key={letter}
            className="letter-btn"
            onClick={() => handleLetterFilter(letter)}
          >
            {letter.toUpperCase()}
          </button>
        ))}
      </div>

      {loading && (
        <div className="state-container">
          <div className="spinner"></div>
          <p>Loading meals...</p>
        </div>
      )}

      {error && !loading && (
        <div className="state-container error-state">
          <span className="state-icon">🍽️</span>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="meals-grid">
          {meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              isLiked={isLiked(meal.idMeal)}
              onToggleLike={onToggleLike}
            />
          ))}
        </div>
      )}

      {!loading && meals.length === 0 && !error && (
        <div className="state-container">
          <span className="state-icon">🔍</span>
          <p>No meals found.</p>
        </div>
      )}
    </div>
  );
}

export default SearchPage;
