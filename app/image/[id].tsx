import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Heart, Download, Share2, Eye, User } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring 
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function ImageDetail() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  
  const scaleValue = useSharedValue(0.9);
  
  const imageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleValue.value }],
    };
  });

  const handleImageLoad = () => {
    setIsImageLoaded(true);
    scaleValue.value = withSpring(1, { duration: 800 });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this beautiful image: ${params.title}`,
        url: params.url as string,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={toggleFavorite}
            >
              <Heart 
                size={24} 
                color={isFavorite ? "#ec4899" : "#ffffff"}
                fill={isFavorite ? "#ec4899" : "transparent"}
              />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleShare}
            >
              <Share2 size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
          <Image
            source={{ uri: params.url as string }}
            style={styles.image}
            onLoad={handleImageLoad}
            resizeMode="cover"
          />
        </Animated.View>

        <View style={styles.content}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>{params.title}</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{params.category}</Text>
            </View>
          </View>

          <View style={styles.photographerSection}>
            <View style={styles.photographerInfo}>
              <View style={styles.photographerAvatar}>
                <User size={20} color="#64748b" />
              </View>
              <View>
                <Text style={styles.photographerName}>{params.photographer}</Text>
                <Text style={styles.photographerLabel}>Photographer</Text>
              </View>
            </View>
          </View>

          <View style={styles.statsSection}>
            <View style={styles.statItem}>
              <Heart size={18} color="#ec4899" />
              <Text style={styles.statText}>{params.likes} likes</Text>
            </View>
            <View style={styles.statItem}>
              <Eye size={18} color="#2563eb" />
              <Text style={styles.statText}>{params.views} views</Text>
            </View>
          </View>

          {params.description && (
            <View style={styles.descriptionSection}>
              <Text style={styles.descriptionTitle}>Description</Text>
              <Text style={styles.description}>{params.description}</Text>
            </View>
          )}

          <TouchableOpacity style={styles.downloadButton}>
            <Download size={20} color="#ffffff" />
            <Text style={styles.downloadText}>Download Image</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: width,
    height: height * 0.6,
    backgroundColor: '#000000',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  title: {
    flex: 1,
    fontSize: 28,
    fontWeight: '700',
    color: '#1e293b',
    lineHeight: 36,
    marginRight: 16,
  },
  categoryBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563eb',
  },
  photographerSection: {
    marginBottom: 24,
  },
  photographerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photographerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  photographerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  photographerLabel: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  statsSection: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
  },
  descriptionSection: {
    marginBottom: 32,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  downloadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});