import { FlatList, StyleSheet } from 'react-native';

import { api } from '../api';
import useApiData from '../hooks/useApiData';
import { useFavorites } from '../context/FavoritesContext';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import Message from '../components/Message';

export default function MealListScreen({ route, navigation }) {
  const { query, category, showFavorites } = route.params;
  const { favorites } = useFavorites();

  let url = null;
  if (query) url = api.search(query);
  else if (category) url = api.byCategory(category);

  const { data, loading, error, retry } = useApiData(url);

  const meals = showFavorites ? favorites : data?.meals ?? [];
  const title = showFavorites ? 'My favorites' : category ? `${category} meals` : `Results for "${query}"`;
  const emptyText = showFavorites ? 'No favorites yet.' : 'No meals found. Try another search.';

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={meals}
      keyExtractor={(item) => item.idMeal}
      ListHeaderComponent={<Header title={title} />}
      renderItem={({ item }) => (
        <ListItem
          title={item.strMeal}
          image={item.strMealThumb}
          onPress={() => navigation.navigate('MealDetails', { id: item.idMeal })}
        />
      )}
      ListEmptyComponent={
        <Message loading={loading} text={error ?? emptyText} onRetry={error ? retry : undefined} />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
});
