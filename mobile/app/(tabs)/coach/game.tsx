import { ScrollView, Text, View } from 'react-native';

export default function GameRunner() {
  return (
    <ScrollView className="flex-1 p-4 gap-4">
      <Text className="text-2xl font-bold">Game</Text>
      <View className="alert alert-info"><Text>Lineups, assignments, and stats coming soon.</Text></View>
    </ScrollView>
  );
}
