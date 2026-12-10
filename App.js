import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <Text style={styles.logo}>E-SIGN</Text>
        <Text style={styles.title}>Welcome to E-SIGN</Text>
        <Text style={styles.subtitle}>
          Sign your documents securely, anytime, anywhere.
        </Text>
        <Text style={styles.owner}>Created by Emmanuel Ngwu</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#174C3C',
    marginBottom: 24,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
  },
  owner: {
    marginTop: 40,
    fontSize: 13,
    color: '#777777',
  },
});
