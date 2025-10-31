import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons'; // Assuming you use this from the layout

// A small animated wrapper for the icon
const TabBarButton = ({
  isFocused,
  onPress,
  onLongPress,
  label,
  iconName,
}) => {
  const scale = useSharedValue(isFocused ? 1.2 : 1);
  const color = isFocused ? '#34C759' : '#8E8E93';

  // Animate scale on focus change
  React.useEffect(() => {
    scale.value = withSpring(isFocused ? 1.2 : 1, { damping: 10, stiffness: 100 });
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <TouchableOpacity
      style={styles.tabButton}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Animated.View style={animatedStyle}>
        <Ionicons
          name={iconName}
          size={26}
          color={color}
        />
      </Animated.View>
      <Text style={[styles.tabLabel, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default function CustomTabBar({ state, descriptors, navigation }) {
  const { bottom } = useSafeAreaInsets();

  return (
    <View style={[styles.tabBarContainer, { paddingBottom: bottom + 5 }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.title !== undefined ? options.title : route.name;
        const isFocused = state.index === index;

        // Get icon name from options
        const icon = options.tabBarIcon({ focused: isFocused, color: 'white' });
        const iconName = icon.props.name;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        return (
          <TabBarButton
            key={route.key}
            isFocused={isFocused}
            onPress={onPress}
            onLongPress={onLongPress}
            label={label}
            iconName={iconName}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderTopWidth: 1,
    borderTopColor: '#3A3A3C',
    paddingTop: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 4,
  },
});