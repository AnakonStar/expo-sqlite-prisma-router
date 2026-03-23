import { Ionicons } from '@expo/vector-icons';
import { forwardRef, useState } from 'react';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';
import colors from 'tailwindcss/colors';

type Props = {
  label?: string;
} & TextInputProps;

export const Input = forwardRef<TextInput, Props>(({ label, ...props }, ref) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View className={`rounded-lg bg-gray-300/50 px-4 ${label ? 'border-t-4 border-gray-400' : ''}`}>
      {label && <Text className="pt-1 font-semibold text-gray-600">{label}</Text>}
      <View className={`flex-row items-center gap-2 ${label ? 'h-12' : 'h-14'}`}>
        <TextInput
          ref={ref}
          {...props}
          placeholderTextColor={colors.gray[400]}
          secureTextEntry={props.secureTextEntry && !isPasswordVisible}
          className={`flex-1 text-lg text-gray-800 ${props.className}`}
        />

        {props.secureTextEntry && (
          <Pressable onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
            <Ionicons name={isPasswordVisible ? 'eye' : 'eye-off'} size={24} color="gray" />
          </Pressable>
        )}
      </View>
    </View>
  );
});

Input.displayName = 'Input';
