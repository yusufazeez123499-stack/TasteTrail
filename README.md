# TasteTrail

A React Native app that helps people discover meals and learn how to cook them.

**Student:** Yusuf Azeez (individual project)

## Project overview
Users can search meals by name or browse by category, see results with photos, and open a meal to read its ingredients and instructions.

**Status:** working and tested on an Android phone with Expo Go (search, categories, meal details, favorites, empty results and no-internet error).

## Features
- Search by name and browse by category
- Meal list using FlatList
- Meal details with photo, ingredients and instructions
- Loading spinner and error or empty-result messages
- Session-only favorites (optional)

## API used
[TheMealDB](https://www.themealdb.com/api.php), requested with Axios and async/await.

## Tech
React Native with Expo, React Navigation, custom `useApiData()` hook, Expo Vector Icons.

## Setup steps
1. Clone the repository: `git clone https://github.com/yusufazeez123499-stack/TasteTrail.git`
2. Install packages: `cd TasteTrail`, then `npm install`
3. Start the app: `npx expo start`
4. Scan the QR code with Expo Go.

## Wireframes
| Home | Meal List | Meal Details |
|---|---|---|
| ![Home](wireframe-1-home.png) | ![Meal List](wireframe-2-meal-list.png) | ![Meal Details](wireframe-3-meal-details.png) |

## Team contributions
Yusuf Azeez: design, wireframes, development, testing, documentation and video presentation (100%).

## Screenshots
| Home | Meal List | Meal Details |
|---|---|---|
| ![Home screen](screenshot-home.png) | ![Meal list screen](screenshot-meal-list.png) | ![Meal details screen](screenshot-details.png) |

| Search results | No results | No internet |
|---|---|---|
| ![Search results](screenshot-search.png) | ![No results message](screenshot-no-results.png) | ![Error message](screenshot-error.png) |
