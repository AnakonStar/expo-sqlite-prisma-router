import { forwardRef } from 'react';
import { Animated, Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';

type Props = {
  title: string;
  endIcon?: React.ReactNode;
  startIcon?: React.ReactNode;
  isLoading?: boolean;
} & TouchableOpacityProps;

export const Button = forwardRef<View, Props>(
  ({ title, endIcon, startIcon, isLoading, ...props }, ref) => {
    const a1 = new Animated.Value(0);
    const a2 = new Animated.Value(0);
    const a3 = new Animated.Value(0);

    const bounce = (v: any, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(v, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(v, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.delay(120),
        ])
      );

    // start animations (will restart on each render, lightweight for small components)
    bounce(a1, 0).start();
    bounce(a2, 120).start();
    bounce(a3, 240).start();

    return (
      <TouchableOpacity
        ref={ref}
        {...props}
        disabled={isLoading || props.disabled}
        className={`${styles.button} ${props.className}`}>
        <>{startIcon && startIcon}</>
        <Text className={styles.buttonText}>{title}</Text>;
        {isLoading ? (
          <View className="flex-row items-center gap-2">
            <Animated.View
              className="h-1.5 w-1.5 rounded-full bg-white"
              style={{
                transform: [{ translateY: a1 }],
              }}
            />
            <Animated.View
              className="h-1.5 w-1.5 rounded-full bg-white"
              style={{
                transform: [{ translateY: a2 }],
              }}
            />
            <Animated.View
              className="h-1.5 w-1.5 rounded-full bg-white"
              style={{
                transform: [{ translateY: a3 }],
              }}
            />
          </View>
        ) : (
          <>{endIcon && endIcon}</>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

const styles = {
  button:
    'items-center bg-brand-500 rounded-lg shadow-md h-14 justify-center gap-2 flex-row disabled:bg-gray-400/60',
  buttonText: 'text-white text-lg font-semibold text-center',
};
