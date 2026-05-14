import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import auth from '@react-native-firebase/auth';

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Welcome to the Store</Text>
      <Text style={styles.sub}>
        Signed in as{'\n'}{auth().currentUser?.email}
      </Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => auth().signOut()}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 12,
    textAlign: 'center',
  },
  sub: {
    fontSize: 15,
    color: '#555',
    marginBottom: 32,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  buttonPressed: {
    backgroundColor: '#c0392b',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
