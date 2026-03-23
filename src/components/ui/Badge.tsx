import { forwardRef } from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';

type Props = {
  title: string;
  variant?: 'light' | 'solid';
  color?: 'success' | 'warning' | 'danger' | 'primary' | 'dark' | 'light';
  textSize?: 'sm' | 'md' | 'lg' | 'xl';
} & TouchableOpacityProps;

export const Badge = forwardRef<View, Props>(({ title, textSize, ...props }, ref) => {
  const variantContainer = {
    light: {
      primary: 'bg-brand-500/25',
      success: 'bg-green-500/25',
      warning: 'bg-yellow-500/25',
      danger: 'bg-red-500/25',
      dark: 'bg-gray-800/25',
      light: 'bg-gray-200/25',
    },
    solid: {
      primary: 'bg-brand-500',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      danger: 'bg-red-500',
      dark: 'bg-gray-800',
      light: 'bg-gray-200',
    },
  };

  const variantText = {
    light: {
      primary: 'text-brand-700',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      danger: 'text-red-700',
      dark: 'text-gray-800',
      light: 'text-gray-700',
    },
    solid: {
      primary: 'text-white',
      success: 'text-white',
      warning: 'text-white',
      danger: 'text-white',
      dark: 'text-white',
      light: 'text-gray-800',
    },
  };

  return (
    <TouchableOpacity
      ref={ref}
      activeOpacity={0.7}
      {...props}
      className={`self-center rounded-full ${variantContainer[props.variant ?? 'light'][props.color ?? 'primary']} px-4 py-1 shadow-md`}>
      <Text
        className={`text-${textSize ?? 'md'} text-center ${variantText[props.variant ?? 'light'][props.color ?? 'primary']}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
});

Badge.displayName = 'Badge';
