import { StyleSheet, View, Text } from 'react-native';

export default function MessageBubble({ direction, text }) {

  const leftSpacer = direction === 'left' ? null : <View style={{ width: 70 }} />;
  const rightSpacer = direction === 'left' ? <View style={{ width: 70 }} /> : null;

  const bubbleStyle = direction === 'left'
    ? [styles.messageBubble, styles.bubbleLeft]
    : [styles.messageBubble, styles.bubbleRight];

  const textStyle = direction === 'left'
    ? styles.textLeft
    : styles.textRight;

  const label = direction === 'left' ? 'Petal & Polish' : 'You';
  const labelStyle = direction === 'left' ? styles.labelLeft : styles.labelRight;

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
      {leftSpacer}
      <View style={styles.bubbleWrapper}>
        <Text style={labelStyle}>{label}</Text>
        <View style={bubbleStyle}>
          <Text style={textStyle}>{text}</Text>
        </View>
      </View>
      {rightSpacer}
    </View>
  );
}

const BLUSH = '#f2d6d0';
const GOLD = '#c9a96e';
const CREAM = '#fdf6f0';
const DARK = '#3a2a2a';

const styles = StyleSheet.create({
  bubbleWrapper: {
    flex: 1,
    marginHorizontal: 10,
  },
  labelLeft: {
    fontSize: 10,
    color: '#c9a96e',
    marginBottom: 3,
    letterSpacing: 0.5,
    marginLeft: 2,
  },
  labelRight: {
    fontSize: 10,
    color: '#aaa',
    marginBottom: 3,
    letterSpacing: 0.5,
    textAlign: 'right',
    marginRight: 2,
  },
  messageBubble: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flex: 1,
  },
  bubbleLeft: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: BLUSH,
    borderTopLeftRadius: 4,
  },
  bubbleRight: {
    backgroundColor: GOLD,
    borderTopRightRadius: 4,
  },
  textLeft: {
    color: DARK,
    fontSize: 14,
    lineHeight: 20,
  },
  textRight: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
});