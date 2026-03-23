import { ExtendedStackNavigationOptions } from 'expo-router/build/layouts/StackClient';
import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = ({
  children,
  options,
  className = '',
  backgroundColor,
  statusBarStyle = 'dark-content',
  edges,
}: {
  children: React.ReactNode;
  options?: ExtendedStackNavigationOptions;
  className?: string;
  backgroundColor?: string;
  statusBarStyle?: 'light-content' | 'dark-content' | 'default';
  edges?: Array<'top' | 'right' | 'bottom' | 'left'>;
}) => {
  return (
    <SafeAreaView edges={edges} className={styles.container} style={{ backgroundColor }}>
      <StatusBar barStyle={statusBarStyle} />
      <View className={`flex-1 ${className}`}>{children}</View>
    </SafeAreaView>
  );
};

const styles = {
  container: 'flex flex-1 h-full',
};
