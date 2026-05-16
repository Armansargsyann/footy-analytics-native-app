import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

// Ogtagordzir partadir "export default"
export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Footy AnalytApp!</Text>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});