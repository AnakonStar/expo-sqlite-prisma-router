import { forwardRef } from 'react';
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';

type Props = {
  children: React.ReactNode;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
} & TouchableOpacityProps;

export const FixedButton = forwardRef<View, Props>(
  ({ children, position = 'bottom-right', ...props }, ref) => {
    const getPosition = () => {
      switch (position) {
        case 'bottom-right':
          return 'bottom-6 right-6';
        case 'bottom-left':
          return 'bottom-6 left-6';
        case 'top-right':
          return 'top-6 right-6';
        case 'top-left':
          return 'top-6 left-6';
      }
    };

    return (
      <TouchableOpacity
        ref={ref}
        {...props}
        className={`${styles.button} ${props.className} ${getPosition()}`}>
        {children}
      </TouchableOpacity>
    );
  }
);

FixedButton.displayName = 'FixedButton';

const styles = {
  button:
    'items-center bg-brand-600 rounded-full shadow-md absolute z-10 px-4 py-2 justify-center elevation-lg',
  buttonText: 'text-white text-lg font-semibold text-center',
};
