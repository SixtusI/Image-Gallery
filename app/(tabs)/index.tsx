import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Download, Eye } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { ImageData } from '@/types/gallery';
import { sampleImages } from '@/data/sampleImages';
import ImageCard from '@/components/ImageCard';
import CategoryFilter from '@/components/CategoryFilter';

const { width } = Dimensions.get('window');

export default function Gallery() {
  const [images, setImages] = useState<ImageData[]>(sampleImages);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const router = useRouter();

  const categories = ['All', 'Nature', 'Architecture', 'People', 'Abstract'];

  const filteredImages = images.filter(
    (image) => selectedCategory === 'All' || image.category === selectedCategory
  );

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate loading new images
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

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
        <Text style={styles.headerTitle}>Gallery</Text>
        <Text style={styles.headerSubtitle}>Discover beautiful images</Text>
      </View>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <FlatList
        data={filteredImages}
        renderItem={renderImage}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.imageGrid}
        columnWrapperStyle={styles.row}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2563eb"
            colors={['#2563eb']}
          />
        }
        showsVerticalScrollIndicator={false}
      />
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
});