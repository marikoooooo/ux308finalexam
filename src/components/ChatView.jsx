import { StyleSheet, View, ScrollView, Text, TouchableOpacity } from 'react-native';
import MessageBubble from './MessageBubble';
import InputBar from './InputBar';

export default function({ scrollToBottom, scrollViewRef, sendMessage, styles, messages, setInputBarText, inputBarText, clearMessages }) {
  return (
    <View style={chatStyles.wrapper}>

      {/* ── HEADER ── */}
      <View style={chatStyles.header}>
        <Text style={chatStyles.headerTitle}>Petal & Polish</Text>
        <Text style={chatStyles.headerSub}>💅 Your personal nail concierge</Text>
      </View>

      {/* ── MESSAGES ── */}
      <ScrollView
        ref={scrollViewRef}
        style={chatStyles.messages}
        contentContainerStyle={{ paddingVertical: 12 }}
        onContentSizeChange={() => scrollToBottom()}
      >
        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            direction={msg.direction}
            text={msg.text}
          />
        ))}

        {/* ── START OVER BUTTON ── */}
        <TouchableOpacity style={chatStyles.startOverButton} onPress={clearMessages}>
          <Text style={chatStyles.startOverText}>↩ Start Over</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* ── INPUT ── */}
      <View style={chatStyles.inputWrapper}>
        <InputBar
          onSendPressed={sendMessage}
          onSizeChange={() => scrollToBottom(false)}
          onChangeText={setInputBarText}
          text={inputBarText}
        />
      </View>

    </View>
  );
}

const BLUSH = '#f2d6d0';
const GOLD = '#c9a96e';
const CREAM = '#fdf6f0';
const DARK = '#3a2a2a';

const chatStyles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: CREAM,
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 52,
    paddingBottom: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: BLUSH,
    alignItems: 'center',
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '700',
    color: DARK,
    letterSpacing: 1.5,
  },
  headerSub: {
    fontSize: 12,
    color: GOLD,
    marginTop: 3,
    letterSpacing: 0.4,
  },
  messages: {
    flex: 1,
    backgroundColor: CREAM,
  },
  inputWrapper: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: BLUSH,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  startOverButton: {
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: GOLD,
    backgroundColor: '#fff',
  },
  startOverText: {
    color: GOLD,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});