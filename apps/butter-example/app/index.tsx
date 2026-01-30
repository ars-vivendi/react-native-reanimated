import { useState } from 'react';
import { StyleSheet, Pressable, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Import Reanimated animation library
import { Animated, withAnimation } from '@ars-vivendi/react-native-reanimated';

export default function Index() {
  const [expanded, setExpanded] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = ['#3498db', '#e74c3c', '#2ecc71', '#9b59b6', '#f39c12'];
  const currentColor = colors[colorIndex];

  const handlePress = () => {
    // Use withAnimation to animate the state change
    withAnimation({ duration: 300, easing: 'ease-out' }, () => {
      setExpanded(!expanded);
      setColorIndex((prev) => (prev + 1) % colors.length);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      <Text style={styles.title}>
        ✨ Reanimated Animation Test
      </Text>
      
      <Text style={styles.subtitle}>
        Tap the box to test state changes!
      </Text>

      <Pressable onPress={handlePress}>
        {/* Using Animated.View for automatic CSS-like animations */}
        <Animated.View
          style={[
            styles.box,
            {
              height: expanded ? 200 : 100,
              width: expanded ? 300 : 150,
              backgroundColor: currentColor,
              borderRadius: expanded ? 24 : 12,
            },
          ]}
        >
          <Text style={styles.boxText}>
            {expanded ? 'Expanded! 🎉' : 'Tap me'}
          </Text>
        </Animated.View>
      </Pressable>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          State: {expanded ? 'Expanded' : 'Collapsed'}
        </Text>
        <Text style={styles.infoText}>
          Color: {currentColor}
        </Text>
        <Text style={styles.infoText}>
          Library: @ars-vivendi/react-native-reanimated ✓
        </Text>
      </View>

      {/* Multiple Animated boxes with staggered animations */}
      <View style={styles.row}>
        {[0, 1, 2].map((i) => (
          <Animated.View
            key={i}
            style={[
              styles.smallBox,
              {
                opacity: expanded ? 1 : 0.3,
                backgroundColor: colors[(colorIndex + i) % colors.length],
                transform: [
                  { scale: expanded ? 1.2 : 1 },
                ],
              },
            ]}
          />
        ))}
      </View>
      
      <Text style={styles.note}>
        ℹ️ Using @ars-vivendi/react-native-reanimated for CSS-like transitions.{'\n'}
        All style changes are automatically animated!
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 16,
    color: '#8892b0',
    marginBottom: 32,
    textAlign: 'center',
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  boxText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  infoContainer: {
    marginTop: 32,
    padding: 16,
    backgroundColor: '#16213e',
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#64ffda',
    marginVertical: 4,
    fontFamily: 'monospace',
  },
  row: {
    flexDirection: 'row',
    marginTop: 32,
    gap: 16,
  },
  smallBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  note: {
    marginTop: 32,
    fontSize: 12,
    color: '#8892b0',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
