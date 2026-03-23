import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, PanResponder, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  tab: {
    title: string;
    children: React.ReactNode;
    badge?: number;
  }[];
  noRoundedTabs?: boolean;
  onChangeTab?: (index: number) => void;
};

export function TabContainer({ tab, noRoundedTabs, onChangeTab }: Props) {
  const [actualTab, setActualTab] = useState(0);
  const [width, setWidth] = useState(Dimensions.get('window').width);

  const translateX = useRef(new Animated.Value(0)).current;
  const offsetRef = useRef(0);

  // Atualiza a largura em caso de rotação
  useEffect(() => {
    const sub = Dimensions.addEventListener?.('change', ({ window }) => {
      setWidth(window.width);
    });
    return () => sub?.remove?.();
  }, []);

  const animateTo = (index: number) => {
    const toValue = -index * width;
    offsetRef.current = toValue;
    Animated.spring(translateX, {
      toValue,
      useNativeDriver: false,
      friction: 9,
      tension: 80,
    }).start();
  };

  const onTabPress = (index: number) => {
    if (index === actualTab) return;
    setActualTab(index);
    onChangeTab?.(index);
    animateTo(index);
  };

  const handleRelease = (vx: number, dx: number) => {
    const swipeThreshold = width * 0.25; // distância mínima
    const velocityThreshold = 0.3; // velocidade mínima

    // Calcula posição atual
    const currentOffset = offsetRef.current + dx;
    const rawIndex = -currentOffset / width;

    let newIndex = actualTab;

    if (dx > swipeThreshold || vx > velocityThreshold) {
      newIndex = Math.max(0, Math.floor(rawIndex));
    } else if (dx < -swipeThreshold || vx < -velocityThreshold) {
      newIndex = Math.min(tab.length - 1, Math.ceil(rawIndex));
    } else {
      newIndex = Math.round(rawIndex);
    }

    newIndex = Math.max(0, Math.min(tab.length - 1, newIndex));

    setActualTab(newIndex);
    onChangeTab?.(newIndex);
    animateTo(newIndex);
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 5,
      onPanResponderGrant: () => {
        translateX.stopAnimation((value) => {
          offsetRef.current = value;
        });
      },
      onPanResponderMove: (_, g) => {
        const totalWidth = width * (tab.length - 1);
        let nextOffset = offsetRef.current + g.dx;
        nextOffset = Math.min(0, Math.max(-totalWidth, nextOffset));
        translateX.setValue(nextOffset);
      },
      onPanResponderRelease: (_, g) => handleRelease(g.vx, g.dx),
      onPanResponderTerminate: (_, g) => handleRelease(g.vx, g.dx),
      onPanResponderTerminationRequest: () => false,
    })
  ).current;

  return (
    <View className="flex-1">
      {/* Cabeçalho */}
      <View className="flex-row">
        {tab.map((item, index) => (
          <TouchableOpacity
            key={index}
            disabled={actualTab === index}
            onPress={() => onTabPress(index)}
            activeOpacity={0.8}
            className={`flex-1 items-center py-2 mx-6 rounded-full ${actualTab === index ? 'bg-brand-500' : 'bg-transparent'}`}>
            {item.badge && (
              <View
                className={`absolute -right-2 -top-1 h-6 items-center justify-center px-2 ${actualTab === index ? 'bg-brand-600' : 'bg-gray-200'} rounded-full text-xs font-semibold`}>
                <Text className={`text-sm font-semibold ${actualTab === index ? 'text-white' : 'text-gray-700'}`}>{item.badge}</Text>
              </View>
            )}
            <Text
              numberOfLines={1}
              className={`text-ellipsis px-2 text-xl font-semibold ${actualTab === index ? 'text-white' : 'text-gray-700'}`}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Conteúdo */}
      <View className="flex-1 overflow-hidden" {...panResponder.panHandlers}>
        <Animated.View
          style={{
            flexDirection: 'row',
            width: width * tab.length,
            transform: [{ translateX }],
          }}>
          {tab.map((item, i) => (
            <View key={i} style={{ width }}>
              {item.children}
            </View>
          ))}
        </Animated.View>
      </View>
    </View>
  );
}
