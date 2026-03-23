import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { colors } from '@/theme/colors';
import { router } from 'expo-router';
import { View } from 'react-native';

export const screenOptions = {
  headerShown: false,
};

export default function Login() {
  return (
    <Container
      edges={['top']}
      className="bg-brand-500"
      backgroundColor={colors.brand[500]}
      statusBarStyle="light-content">
      <View className="flex-1"></View>
      <View className="flex-1 gap-4 rounded-t-3xl bg-white px-4 pt-8">
        <Input
          placeholder="email@example.com"
          label="Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input placeholder="********" label="Senha" secureTextEntry />

        <Badge title="Esqueceu sua senha? Clique aqui" />
        <Button title="Entrar" onPress={() => router.push('/home')} />
        <Badge title="Não possui uma conta? Criar uma" />
      </View>
    </Container>
  );
}
