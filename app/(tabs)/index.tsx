import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function MuralScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mural</Text>
      <Link href="/item/1" style={styles.link}>
        Abrir item de teste
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  link: { fontSize: 16, color: '#0F766E' },
});