import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

/* ──────────────────────────────────────────────
   Theme-aware palette
   ────────────────────────────────────────────── */
const palette = {
  light: {
    cardBg: 'rgba(108, 99, 255, 0.04)',
    cardBorder: 'rgba(108, 99, 255, 0.10)',
    inputBg: 'rgba(108, 99, 255, 0.05)',
    inputBorder: 'rgba(108, 99, 255, 0.22)',
    inputText: '#11181C',
    surfaceBg: 'rgba(108, 99, 255, 0.07)',
    surfaceBorder: 'rgba(108, 99, 255, 0.14)',
    todoItemBg: 'rgba(108, 99, 255, 0.03)',
    todoItemBorder: 'rgba(108, 99, 255, 0.08)',
    previewText: '#2D2B55',
    mutedText: '#687076',
    divider: 'rgba(0, 0, 0, 0.06)',
    placeholder: '#9BA1A6',
  },
  dark: {
    cardBg: 'rgba(108, 99, 255, 0.08)',
    cardBorder: 'rgba(108, 99, 255, 0.18)',
    inputBg: 'rgba(255, 255, 255, 0.06)',
    inputBorder: 'rgba(108, 99, 255, 0.30)',
    inputText: '#ECEDEE',
    surfaceBg: 'rgba(108, 99, 255, 0.12)',
    surfaceBorder: 'rgba(108, 99, 255, 0.22)',
    todoItemBg: 'rgba(255, 255, 255, 0.04)',
    todoItemBorder: 'rgba(255, 255, 255, 0.08)',
    previewText: '#D8D5FF',
    mutedText: '#9BA1A6',
    divider: 'rgba(255, 255, 255, 0.08)',
    placeholder: '#687076',
  },
};

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = palette[colorScheme];

  // Level 1 – Greeting state
  const [name, setName] = useState('');

  // Level 2 – Counter state
  const [count, setCount] = useState(0);

  // Level 3 – To-Do state
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState<string[]>([]);

  // --- Handlers ---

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

  const handleReset = () => setName('');

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => Math.max(0, prev - 1));

  const handleAddTodo = () => {
    if (!todoText.trim()) return;
    setTodos((prev) => [...prev, todoText.trim()]);
    setTodoText('');
  };

  const handleRemoveTodo = (index: number) => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  };

  /* ── Dynamic styles that respond to the theme ── */
  const themed = {
    card: {
      backgroundColor: colors.cardBg,
      borderColor: colors.cardBorder,
    },
    input: {
      backgroundColor: colors.inputBg,
      borderColor: colors.inputBorder,
      color: colors.inputText,
    },
    surface: {
      backgroundColor: colors.surfaceBg,
      borderColor: colors.surfaceBorder,
    },
    todoItem: {
      backgroundColor: colors.todoItemBg,
      borderColor: colors.todoItemBorder,
    },
    divider: {
      borderTopColor: colors.divider,
    },
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#6C63FF', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
          }}
          style={styles.headerImage}
          contentFit="cover"
        />
      }>
      {/* ── Hero ── */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Hey there!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.subtitleContainer}>
        <ThemedText style={[styles.subtitleText, { color: colors.mutedText }]}>
          Welcome to the interactive experience. Tell us who you are!
        </ThemedText>
      </ThemedView>

      {/* ── Image Card ── */}
      <ThemedView style={[styles.imageCard, themed.card]}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
          }}
          style={styles.cardImage}
          contentFit="cover"
        />
        <ThemedView style={styles.imageOverlay}>
          <ThemedText type="defaultSemiBold" style={styles.imageCaption}>
            Built with Expo & React Native
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* ═══════════════════════════════════════════
          LEVEL 1 — Greeting + Reset
         ═══════════════════════════════════════════ */}
      <View style={[styles.card, themed.card]}>
        <ThemedText style={styles.cardLabel}>GREETING</ThemedText>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          What's your name?
        </ThemedText>

        <TextInput
          style={[styles.textInput, themed.input]}
          placeholder="Type your name here…"
          placeholderTextColor={colors.placeholder}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.btnPrimary, !name.trim() && styles.btnDisabled]}
            onPress={handleGreet}
            activeOpacity={0.8}>
            <ThemedText style={styles.btnPrimaryText}>
              {name.trim() ? 'Say Hello' : 'Enter name'}
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnOutline, !name.trim() && styles.btnOutlineDisabled]}
            onPress={handleReset}
            activeOpacity={0.8}>
            <ThemedText
              style={[styles.btnOutlineText, !name.trim() && styles.btnOutlineTextDisabled]}>
              Reset
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Live preview */}
        {name.trim() ? (
          <View style={[styles.previewBanner, themed.surface]}>
            <ThemedText style={[styles.previewText, { color: colors.previewText }]}>
              Hello, {name.trim()}! 🎉
            </ThemedText>
          </View>
        ) : null}
      </View>

      {/* ═══════════════════════════════════════════
          LEVEL 2 — Counter
         ═══════════════════════════════════════════ */}
      <View style={[styles.card, themed.card]}>
        <ThemedText style={styles.cardLabel}>COUNTER</ThemedText>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Tap to count
        </ThemedText>

        <View style={[styles.counterDisplay, themed.surface]}>
          <ThemedText style={styles.counterValue}>{count}</ThemedText>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.counterBtn,
              styles.counterBtnDecrement,
              count === 0 && styles.btnDisabled,
            ]}
            onPress={handleDecrement}
            activeOpacity={0.8}>
            <ThemedText style={styles.counterBtnText}>−</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.counterBtn, styles.counterBtnIncrement]}
            onPress={handleIncrement}
            activeOpacity={0.8}>
            <ThemedText style={styles.counterBtnText}>+</ThemedText>
          </TouchableOpacity>
        </View>

        {count > 0 && (
          <TouchableOpacity
            onPress={() => setCount(0)}
            activeOpacity={0.7}
            style={styles.counterResetLink}>
            <ThemedText style={styles.counterResetText}>Reset to 0</ThemedText>
          </TouchableOpacity>
        )}
      </View>

      {/* ═══════════════════════════════════════════
          LEVEL 3 — Mini To-Do List
         ═══════════════════════════════════════════ */}
      <View style={[styles.card, themed.card]}>
        <ThemedText style={styles.cardLabel}>TO-DO LIST</ThemedText>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Stay on track
        </ThemedText>

        <View style={styles.todoInputRow}>
          <TextInput
            style={[styles.textInput, styles.todoInput, themed.input]}
            placeholder="Add a new task…"
            placeholderTextColor={colors.placeholder}
            value={todoText}
            onChangeText={setTodoText}
            onSubmitEditing={handleAddTodo}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[styles.todoAddBtn, !todoText.trim() && styles.btnDisabled]}
            onPress={handleAddTodo}
            activeOpacity={0.8}>
            <ThemedText style={styles.todoAddBtnText}>Add</ThemedText>
          </TouchableOpacity>
        </View>

        {todos.length === 0 ? (
          <View style={[styles.todoEmpty, themed.surface]}>
            <ThemedText style={[styles.todoEmptyText, { color: colors.mutedText }]}>
              No tasks yet — add one above!
            </ThemedText>
          </View>
        ) : (
          <ScrollView
            style={styles.todoList}
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}>
            {todos.map((item, index) => (
              <View key={`${item}-${index}`} style={[styles.todoItem, themed.todoItem]}>
                <View style={styles.todoBullet} />
                <ThemedText style={styles.todoItemText}>{item}</ThemedText>
                <TouchableOpacity
                  onPress={() => handleRemoveTodo(index)}
                  hitSlop={8}
                  activeOpacity={0.6}>
                  <ThemedText style={styles.todoRemove}>✕</ThemedText>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        )}

        {todos.length > 0 && (
          <ThemedText style={styles.todoCount}>
            {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
          </ThemedText>
        )}
      </View>

      {/* ── Footer ── */}
      <ThemedView style={[styles.footerCard, themed.divider]}>
        <ThemedText type="defaultSemiBold" style={styles.footerTitle}>
          About This App
        </ThemedText>
        <ThemedText style={[styles.footerText, { color: colors.mutedText }]}>
          This interactive demo showcases TextInput, Buttons, Images, Alerts, a
          Counter, and a To-Do list — all in a modern React Native + Expo app.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

/* ──────────────────────────────────────────────
   Static styles (theme-neutral)
   ────────────────────────────────────────────── */
const ACCENT = '#6C63FF';
const ACCENT_LIGHT = '#B0ADFF';
const RADIUS = 14;

const styles = StyleSheet.create({
  /* ── Layout ── */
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
  },

  /* ── Header image ── */
  headerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },

  /* ── Image card ── */
  imageCard: {
    borderRadius: RADIUS + 2,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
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
    opacity: 0.75,
  },

  /* ── Generic card ── */
  card: {
    borderRadius: RADIUS + 2,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: ACCENT,
    marginBottom: 4,
  },
  cardTitle: {
    marginBottom: 14,
  },

  /* ── Text input ── */
  textInput: {
    borderWidth: 1.5,
    borderRadius: RADIUS,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },

  /* ── Button row ── */
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  btnPrimary: {
    flex: 1,
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: RADIUS,
    alignItems: 'center',
    elevation: 3,
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  btnOutline: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: RADIUS,
    borderWidth: 1.5,
    borderColor: ACCENT,
    alignItems: 'center',
  },
  btnOutlineText: {
    color: ACCENT,
    fontSize: 15,
    fontWeight: '700',
  },
  btnOutlineDisabled: {
    borderColor: ACCENT_LIGHT,
  },
  btnOutlineTextDisabled: {
    color: ACCENT_LIGHT,
  },
  btnDisabled: {
    opacity: 0.5,
  },

  /* ── Live preview ── */
  previewBanner: {
    marginTop: 16,
    borderRadius: RADIUS,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
  },
  previewText: {
    fontSize: 18,
    fontWeight: '600',
  },

  /* ── Counter ── */
  counterDisplay: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS,
    paddingVertical: 24,
    marginBottom: 4,
    borderWidth: 1,
  },
  counterValue: {
    fontSize: 56,
    fontWeight: '800',
    color: ACCENT,
    lineHeight: 64,
  },
  counterBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: RADIUS,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  counterBtnDecrement: {
    backgroundColor: '#FF6B6B',
  },
  counterBtnIncrement: {
    backgroundColor: '#51CF66',
  },
  counterBtnText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 28,
  },
  counterResetLink: {
    alignSelf: 'center',
    marginTop: 12,
  },
  counterResetText: {
    fontSize: 13,
    fontWeight: '600',
    color: ACCENT,
    textDecorationLine: 'underline',
  },

  /* ── To-Do ── */
  todoInputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'stretch',
  },
  todoInput: {
    flex: 1,
  },
  todoAddBtn: {
    backgroundColor: ACCENT,
    borderRadius: RADIUS,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  todoAddBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  todoList: {
    marginTop: 16,
    maxHeight: 260,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS - 2,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
    borderWidth: 1,
  },
  todoBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ACCENT,
    marginRight: 12,
  },
  todoItemText: {
    flex: 1,
    fontSize: 15,
  },
  todoRemove: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '700',
    paddingLeft: 10,
  },
  todoEmpty: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 24,
    borderRadius: RADIUS,
    borderWidth: 1,
  },
  todoEmptyText: {
    fontSize: 14,
  },
  todoCount: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    color: ACCENT,
    textAlign: 'right',
    letterSpacing: 0.4,
  },

  /* ── Footer ── */
  footerCard: {
    borderTopWidth: 1,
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
  },
});
