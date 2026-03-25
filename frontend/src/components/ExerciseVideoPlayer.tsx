import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';

interface ExerciseVideoPlayerProps {
  videoId: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  exerciseName: string;
}

export default function ExerciseVideoPlayer({
  videoId,
  videoUrl,
  thumbnailUrl,
  exerciseName,
}: ExerciseVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // YouTube embed URL with autoplay, loop, and mute
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&mute=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0&showinfo=0&playsinline=1`;

  const handlePlay = () => {
    setIsPlaying(true);
  };

  if (!isPlaying) {
    // Show thumbnail with play button
    return (
      <TouchableOpacity style={styles.container} onPress={handlePlay} activeOpacity={0.8}>
        <View style={styles.thumbnailContainer}>
          {thumbnailUrl ? (
            <View style={styles.thumbnailBackground}>
              <Text style={styles.thumbnailText}>{exerciseName}</Text>
            </View>
          ) : (
            <View style={styles.thumbnailBackground}>
              <Ionicons name="videocam" size={40} color="#666" />
              <Text style={styles.thumbnailText}>{exerciseName}</Text>
            </View>
          )}
          <View style={styles.playButtonOverlay}>
            <View style={styles.playButton}>
              <Ionicons name="play" size={32} color="#FFF" />
            </View>
            <Text style={styles.tapToPlay}>Toque para ver o vídeo</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // Show video player
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <View style={styles.videoContainer}>
          {isLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#FF6B35" />
              <Text style={styles.loadingText}>Carregando vídeo...</Text>
            </View>
          )}
          <iframe
            src={embedUrl}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              borderRadius: 16,
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setIsLoading(false)}
          />
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={() => setIsPlaying(false)}>
          <Ionicons name="close-circle" size={28} color="#FF6B35" />
        </TouchableOpacity>
      </View>
    );
  }

  // Native platforms - use WebView
  return (
    <View style={styles.container}>
      <View style={styles.videoContainer}>
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#FF6B35" />
            <Text style={styles.loadingText}>Carregando vídeo...</Text>
          </View>
        )}
        <WebView
          source={{ uri: embedUrl }}
          style={styles.webview}
          allowsFullscreenVideo
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          onLoadEnd={() => setIsLoading(false)}
        />
      </View>
      <TouchableOpacity style={styles.closeButton} onPress={() => setIsPlaying(false)}>
        <Ionicons name="close-circle" size={28} color="#FF6B35" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1A1A1A',
  },
  thumbnailContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
  },
  thumbnailBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#252525',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },
  thumbnailText: {
    color: '#666',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  playButtonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 16,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 4,
  },
  tapToPlay: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 12,
    fontWeight: '600',
  },
  videoContainer: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    color: '#888',
    fontSize: 14,
    marginTop: 12,
  },
  closeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 14,
  },
});
