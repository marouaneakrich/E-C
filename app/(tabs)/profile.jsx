import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Username: AppUser</Text>
        <Text style={styles.infoText}>Email: user@example.com</Text>
        <Text style={styles.infoText}>Member Since: 2025</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 40,
  },
  infoBox: {
    backgroundColor: '#1C1C1E',
    width: '90%',
    padding: 20,
    borderRadius: 10,
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 28,
  },
});