import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-press-kit';

export default function App() {
  return (
    <View style={styles.container}>
      <Button onPress={() => {}}>Press me</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
});
