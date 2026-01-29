import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-press-kit';

export default function App() {
  return (
    <View style={styles.container}>
      <Button
        onPress={() => {
          const start = Date.now();
          while (Date.now() - start < 200) {}
          console.log('pressed');
        }}
      >
        Press me
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
});
