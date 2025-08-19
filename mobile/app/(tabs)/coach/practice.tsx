import { ScrollView, Text, View } from 'react-native';

export default function PracticeRunner() {
  return (
    <ScrollView className="flex-1 p-4 gap-4">
      <Text className="text-2xl font-bold">Practice</Text>
      <View className="alert alert-info"><Text>Timers, drills, and notes coming soon.</Text></View>
    </ScrollView>
  );
}
