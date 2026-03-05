import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Alert,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [name, setName] = useState('');

  const handleGreet = () => {
    const greeting = name.trim()
      ? `Hello, ${name.trim()}! Welcome to our app 👋`
      : 'Please enter your name first!';

    if (Platform.OS === 'web') {
      window.alert(greeting);
    } else {
      Alert.alert('Greeting', greeting);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#6C63FF', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80' }}
          style={styles.headerImage}
          contentFit="cover"
        />
      }>
      {/* Greeting Section */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Hey there!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.subtitleContainer}>
        <ThemedText style={styles.subtitleText}>
          Welcome to the interactive experience. Tell us who you are!
        </ThemedText>
      </ThemedView>

      {/* Logo / Image Section */}
      <ThemedView style={styles.imageCard}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80' }}
          style={styles.cardImage}
          contentFit="cover"
        />
        <ThemedView style={styles.imageOverlay}>
          <ThemedText type="defaultSemiBold" style={styles.imageCaption}>
            Built with Expo & React Native
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Input Section */}
      <ThemedView style={styles.inputSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          What's your name?
        </ThemedText>
        <TextInput
          style={styles.textInput}
          placeholder="Type your name here..."
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
        />
      </ThemedView>

      {/* Button Section */}
      <TouchableOpacity
        style={[styles.button, !name.trim() && styles.buttonDisabled]}
        onPress={handleGreet}
        activeOpacity={0.8}>
        <ThemedText style={styles.buttonText}>
          {name.trim() ? `Say Hello to ${name.trim()}` : 'Enter your name above'}
        </ThemedText>
      </TouchableOpacity>

      {/* Live Preview */}
      {name.trim() ? (
        <ThemedView style={styles.previewCard}>
          <ThemedText style={styles.previewLabel}>Live Preview</ThemedText>
          <ThemedText type="title" style={styles.previewGreeting}>
            Hello, {name.trim()}! 🎉
          </ThemedText>
          <ThemedText style={styles.previewSubtext}>
            Press the button above to get a proper greeting!
          </ThemedText>
        </ThemedView>
      ) : null}

      {/* Footer Info */}
      <ThemedView style={styles.footerCard}>
        <ThemedText type="defaultSemiBold" style={styles.footerTitle}>
          About This App
        </ThemedText>
        <ThemedText style={styles.footerText}>
          This interactive demo showcases TextInput, Buttons, Images, and Alerts
          in a modern React Native + Expo app.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  subtitleContainer: {
    marginBottom: 20,
  },
  subtitleText: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.7,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  imageCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  imageOverlay: {
    padding: 12,
    backgroundColor: 'transparent',
  },
  imageCaption: {
    fontSize: 14,
    opacity: 0.8,
  },
  inputSection: {
    marginBottom: 16,
    gap: 10,
  },
  sectionTitle: {
    marginBottom: 4,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#6C63FF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: '#F8F7FF',
    color: '#11181C',
  },
  button: {
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#B0ADFF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  previewCard: {
    backgroundColor: '#F0EEFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D8D5FF',
    alignItems: 'center',
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#6C63FF',
    marginBottom: 8,
  },
  previewGreeting: {
    textAlign: 'center',
    color: '#2D2B55',
    marginBottom: 4,
  },
  previewSubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
    color: '#2D2B55',
  },
  footerCard: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 20,
    gap: 8,
    marginBottom: 16,
  },
  footerTitle: {
    fontSize: 16,
  },
  footerText: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.6,
  },
});
