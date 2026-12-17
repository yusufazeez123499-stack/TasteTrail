import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { api } from '../api';
import useApiData from '../hooks/useApiData';
import { useFavorites } from '../context/FavoritesContext';
import Header from '../components/Header';
import Message from '../components/Message';
import { colors } from '../theme';

// The API returns ingredients as 20 numbered fields, so collect the filled ones.
function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() ?? '';
    if (name) list.push(`${measure} ${name}`.trim());
  }
  return list;
}

export default function MealDetailsScreen({ route }) {
  const { data, loading, error, retry } = useApiData(api.details(route.params.id));
  const { isFavorite, toggleFavorite } = useFavorites();
  const meal = data?.meals?.[0];

  if (!meal) {
    return <Message loading={loading} text={error ?? 'Recipe not found.'} onRetry={error ? retry : undefined} />;
  }

  const favorite = isFavorite(meal.idMeal);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View>
        <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
        <Pressable
          style={styles.heart}
          onPress={() => toggleFavorite(meal)}
          accessibilityLabel={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={28} color={colors.primary} />
        </Pressable>
      </View>

      <Header title={meal.strMeal} subtitle={`${meal.strCategory} · ${meal.strArea}`} />

      <Text style={styles.section}>Ingredients</Text>
      {getIngredients(meal).map((line, index) => (
        <Text key={index} style={styles.body}>• {line}</Text>
      ))}

      <Text style={styles.section}>Instructions</Text>
      <Text style={styles.body}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  image: { width: '100%', aspectRatio: 1.4, borderRadius: 12, marginBottom: 16 },
  heart: { position: 'absolute', top: 10, right: 10, padding: 8, borderRadius: 24, backgroundColor: '#fff' },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 12, marginBottom: 8, color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
});
