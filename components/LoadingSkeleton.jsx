import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - 16 * 2 - 8 * 2) / 2; // (Screen - padding - margin) / 2

const SkeletonCard = () => (
  <View style={styles.card}>
    <View style={styles.image} />
    <View style={styles.title} />
    <View style={styles.price} />
  </View>
);

export default function LoadingSkeleton() {
  return (
    <View style={styles.container}>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  card: {
    width: cardWidth,
    margin: 8,
    height: 220,
    backgroundColor: '#1C1C1E',
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#3A3A3C',
  },
  title: {
    width: '80%',
    height: 20,
    backgroundColor: '#3A3A3C',
    borderRadius: 4,
    margin: 8,
  },
  price: {
    width: '40%',
    height: 16,
    backgroundColor: '#3A3A3C',
    borderRadius: 4,
    marginHorizontal: 8,
  },
});