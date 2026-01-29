import { Text, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import { type ButtonProps } from './button.types';
import { createButtonStyles } from './button.styles';
import { useTheme } from '../../hooks';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  children,
  scaleOnPress,
  disabled,
  onPressIn,
  onPressOut,
  style,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const styles = createButtonStyles(theme);

  const scale = useSharedValue(1);

  const pressScale = scaleOnPress ?? theme.motion.press.scale;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      {...props}
      disabled={disabled}
      style={[
        styles.container,
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
      onPressIn={(e) => {
        scale.value = withTiming(pressScale, {
          duration: theme.motion.press.durationIn,
        });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.value = withTiming(1, {
          duration: theme.motion.press.durationOut,
        });
        onPressOut?.(e);
      }}
    >
      <Text style={styles.text}>{children}</Text>
    </AnimatedPressable>
  );
}
