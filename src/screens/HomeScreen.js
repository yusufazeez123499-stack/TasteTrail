import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { api } from '../api';
import useApiData from '../hooks/useApiData';
import { useFavorites } from '../context/FavoritesContext';
import Card from '../components/Card';
import Header from '../components/Header';
import Message from '../components/Message';
import SearchBar from '../components/SearchBar';
import { colors } from '../theme';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { data, loading, error, retry } = useApiData(api.categories());
  const { favorites } = useFavorites();
  const { width } = useWindowDimensions();
  const columns = width > 600 ? 4 : 2; // wider screens get more columns

  const search = () => {
    const name = query.trim();
    if (name) navigation.navigate('MealList', { query: name });
  };

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      contentContainerStyle={styles.content}
      data={data?.categories ?? []}
      keyExtractor={(item) => item.idCategory}
      renderItem={({ item }) => (
        <Card
          title={item.strCategory}
          image={item.strCategoryThumb}
          onPress={() => navigation.navigate('MealList', { category: item.strCategory })}
        />
      )}
      ListHeaderComponent={
        <View>
          <Header title="What will you cook?" subtitle="Search a meal or pick a category" />
          <SearchBar value={query} onChangeText={setQuery} onSubmit={search} />
          <Pressable
            style={styles.favorites}
            onPress={() => navigation.navigate('MealList', { showFavorites: true })}
          >
            <Ionicons name="heart" size={20} color={colors.primary} />
            <Text style={styles.favoritesText}>My favorites ({favorites.length})</Text>
          </Pressable>
        </View>
      }
      ListEmptyComponent={
        <Message loading={loading} text={error ?? 'No categories found.'} onRetry={error ? retry : undefined} />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  favorites: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  favoritesText: { marginLeft: 6, fontSize: 16, color: colors.primary, fontWeight: '600' },
});
