// TheMealDB endpoints. "1" is the free test key.
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const api = {
  categories: () => `${BASE_URL}/categories.php`,
  search: (name) => `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`,
  byCategory: (category) => `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
  details: (id) => `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
};
