import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import InputBar from "./InputBar";

export default function WelcomeView({ scrollToBottom, sendMessage, setInputBarText, inputBarText }) {

  const handleQuickAction = (text) => {
    setInputBarText(text);
    setTimeout(() => {
      sendMessage();
    }, 50);
  };

  const quickActions = [
    { label: '💅 Gel Manicure', value: 'Gel Manicure' },
    { label: '🦶 Pedicure', value: 'Pedicure' },
    { label: '🎨 Nail Art', value: 'Nail Art' },
    { label: '👯 Book for Two', value: 'Book for Two' },
    { label: '💰 See Pricing', value: 'See Pricing' },
  ];

  return (
    <View style={styles.container}>

      {/* ── PART 1: HERO UNIT ── */}
      <View style={styles.hero}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80' }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.salonName}>Petal & Polish</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>Indulge in the art of beautiful nails.</Text>
          <Text style={styles.subTagline}>Luxury nail care, tailored just for you.</Text>
        </View>
      </View>

      {/* ── PART 2: CHAT PROMPT ── */}
      <View style={styles.chatPromptSection}>
        <Text style={styles.chatLabel}>✨ How can we pamper you today?</Text>
        <InputBar
          onSendPressed={sendMessage}
          onSizeChange={() => scrollToBottom(false)}
          onChangeText={setInputBarText}
          text={inputBarText}
        />
      </View>

      {/* ── PART 3: QUICK ACTION BUTTONS ── */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.quickActionsLabel}>Popular services</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickActionsRow}
        >
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.value}
              style={styles.quickActionButton}
              onPress={() => handleQuickAction(action.value)}
              activeOpacity={0.75}
            >
              <Text style={styles.quickActionText}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

    </View>
  );
}

const BLUSH = '#f2d6d0';
const GOLD = '#c9a96e';
const CREAM = '#fdf6f0';
const DARK = '#3a2a2a';
const MUTED = '#8a7070';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: CREAM,
    flexDirection: 'column',
  },

  // ── Hero ──
  hero: {
    flex: 1,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(242, 214, 208, 0.45)',
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  salonName: {
    fontFamily: 'serif',
    fontSize: 42,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: GOLD,
    marginVertical: 12,
    borderRadius: 2,
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    fontStyle: 'italic',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  subTagline: {
    fontSize: 13,
    color: '#f9eee9',
    marginTop: 6,
    textAlign: 'center',
    letterSpacing: 0.3,
  },

  // ── Chat Prompt ──
  chatPromptSection: {
    backgroundColor: '#fff',
    paddingTop: 14,
    paddingHorizontal: 12,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: BLUSH,
  },
  chatLabel: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 8,
    letterSpacing: 0.3,
  },

  // ── Quick Actions ──
  quickActionsSection: {
    backgroundColor: CREAM,
    paddingVertical: 14,
    paddingLeft: 12,
    borderTopWidth: 1,
    borderTopColor: BLUSH,
  },
  quickActionsLabel: {
    fontSize: 11,
    color: MUTED,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  quickActionsRow: {
    flexDirection: 'row',
    paddingRight: 12,
    gap: 8,
  },
  quickActionButton: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: GOLD,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  quickActionText: {
    color: DARK,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
});