import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

// A tappable tile used for categories.
export default function Card({ title, image, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 10,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  image: { width: '100%', height: 80 },
  title: { marginTop: 8, fontSize: 16, fontWeight: '600', color: colors.text },
});
