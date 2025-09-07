import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Heart, Eye } from 'lucide-react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
} from 'react-native-reanimated';
import { ImageData } from '@/types/gallery';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

interface ImageCardProps {
  image: ImageData;
  onPress: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  index: number;
}

export default function ImageCard({
  image,
  onPress,
  onToggleFavorite,
  isFavorite,
  index,
}: ImageCardProps) {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    scale.value = withDelay(
      index * 100,
      withSpring(1, { duration: 600 })
    );
    opacity.value = withDelay(
      index * 100,
      withSpring(1, { duration: 600 })
    );
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handlePress = () => {
    scale.value = withSpring(0.95, { duration: 150 }, () => {
      scale.value = withSpring(1, { duration: 150 });
    });
    onPress();
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
        <View style={styles.card}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: image.url }} style={styles.image} />
            <View style={styles.overlay} />
            
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={onToggleFavorite}
            >
              <Heart
                size={18}
                color={isFavorite ? '#ec4899' : '#ffffff'}
                fill={isFavorite ? '#ec4899' : 'transparent'}
              />
            </TouchableOpacity>

            <View style={styles.statsOverlay}>
              <View style={styles.statItem}>
                <Eye size={14} color="#ffffff" />
                <Text style={styles.statText}>
                  {image.views > 1000 ? `${(image.views / 1000).toFixed(1)}k` : image.views}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={2}>
              {image.title}
            </Text>
            <Text style={styles.photographer} numberOfLines={1}>
              by {image.photographer}
            </Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{image.category}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    position: 'relative',
    height: cardWidth * 1.2,
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f1f5f9',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsOverlay: {
    position: 'absolute',
    bottom: 8,
    left: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: 18,
    marginBottom: 4,
  },
  photographer: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 8,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2563eb',
  },
});