import { View, Text, TouchableOpacity } from 'react-native';

export const ErrorView = ({ message, onRetry }: { message: string, onRetry: () => void }) => (
  <View className="flex-1 items-center justify-center p-6 bg-white dark:bg-slate-900">
    <Text className="text-red-500 text-lg mb-4 text-center">{message || "Có lỗi xảy ra!"}</Text>
    <TouchableOpacity onPress={onRetry} className="bg-blue-600 px-6 py-3 rounded-full">
      <Text className="text-white font-bold">Thử lại</Text>
    </TouchableOpacity>
  </View>
);