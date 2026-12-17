import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

// Shows a spinner, an error with a retry button, or an empty message.
export default function Message({ loading, text, onRetry }) {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <Text style={styles.text}>{text}</Text>
      )}
      {!loading && onRetry ? (
        <Pressable style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  text: { fontSize: 16, textAlign: 'center', color: colors.muted },
  button: { marginTop: 16, padding: 12, borderRadius: 10, backgroundColor: colors.primary },
  buttonText: { color: '#fff', fontWeight: '600' },
});
