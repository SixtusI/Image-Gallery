import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { ImageData } from '@/types/gallery';
import { sampleImages } from '@/data/sampleImages';
import ImageCard from '@/components/ImageCard';
import { useRouter } from 'expo-router';

export default function Favorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['1', '3', '5'])); // Sample favorites
  const router = useRouter();

  const favoriteImages = sampleImages.filter(image => favorites.has(image.id));

  const toggleFavorite = (imageId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(imageId)) {
      newFavorites.delete(imageId);
    } else {
      newFavorites.add(imageId);
    }
    setFavorites(newFavorites);
  };

  const openImageDetail = (image: ImageData) => {
    router.push({
      pathname: '/image/[id]',
      params: { 
        id: image.id,
        url: image.url,
        title: image.title,
        photographer: image.photographer,
        description: image.description,
        category: image.category,
        likes: image.likes.toString(),
        views: image.views.toString(),
      },
    });
  };

  const renderImage = ({ item, index }: { item: ImageData; index: number }) => (
    <ImageCard
      image={item}
      onPress={() => openImageDetail(item)}
      onToggleFavorite={() => toggleFavorite(item.id)}
      isFavorite={favorites.has(item.id)}
      index={index}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {favoriteImages.length} saved images
        </Text>
      </View>

      {favoriteImages.length > 0 ? (
        <FlatList
          data={favoriteImages}
          renderItem={renderImage}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.imageGrid}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Heart size={64} color="#cbd5e1" />
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptySubtitle}>
            Start exploring and tap the heart icon to save your favorite images
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '400',
  },
  imageGrid: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#475569',
    marginTop: 24,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
});