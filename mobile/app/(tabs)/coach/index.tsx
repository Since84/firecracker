import { Link } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

export default function CoachTab() {
  return (
    <ScrollView className="flex-1 p-4 gap-4">
      <Text className="text-2xl font-bold">Coach Suite</Text>
      <View className="gap-3">
        <Link href="./practice" className="btn">Run Practice</Link>
        <Link href="./game" className="btn">Run Game</Link>
      </View>
    </ScrollView>
  );
}
