import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import gifData from './data/data.js';

export default function HomeScreen() {
  const router = useRouter();

  const handleGifSelect = (gif) => {
    router.push({
      pathname: "/screens/FullScreenPlayer",
      params: {
        id: gif.id,
      }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <View className="flex-1 px-3 pt-3">
        {/* Header  */}
        <View className="mb-6">
          <Text className="text-white text-3xl font-bold">GIF Player</Text>
          <Text className="text-gray-400 text-sm mt-1">
            Áudios sincronizados em tela cheia
          </Text>
        </View>

        {/* Stats */}
       <View className="flex-row justify-between items-center mb-6 p-5 bg-gray-800 rounded-2xl">
        <View className="items-center flex-1">
          <Text className="text-white text-3xl font-bold">
            {gifData.gifs.length}
          </Text>
          <Text className="text-gray-400 text-xs mt-1">GIFs disponíveis</Text>
        </View>

        <View className="w-px h-10 bg-gray-700" />

        <View className="items-center flex-1">
          <Text className="text-white text-3xl font-bold">HD</Text>
          <Text className="text-gray-400 text-xs mt-1">Qualidade</Text>
        </View>
      </View>


        {/* Grid */}
        <FlatList
          data={gifData.gifs}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-24"
          renderItem={({ item, index }) => (
            <TouchableOpacity
                className="flex-1 m-1.5 bg-gray-800 rounded-2xl overflow-hidden"
                activeOpacity={0.8}
                onPress={() => handleGifSelect(item)}
              >
              <View className="relative">
                <View className="w-full h-52 bg-gray-900">
                  <Image
                    source={item.thumbnail}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                </View>

                <View className="absolute bottom-0 left-0 right-0 h-20 bg-gray-900/70" />

                <View className="absolute top-3 left-3 bg-black/80 px-3 py-1.5 rounded-full">
                  <Text className="text-white text-xs font-bold">{item.duration}s</Text>
                </View>

                <View className="absolute bottom-3 right-3 w-11 h-11 bg-purple-600/90 rounded-full items-center justify-center shadow-lg shadow-purple-800">
                  <Entypo name="controller-play" size={26} color="white" />
                </View>

              </View>

              <View className="p-3">
                <Text className="text-white font-semibold text-sm" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-gray-400 text-xs mt-1" numberOfLines={2}>
                  Clique para reproduzir em tela cheia
                </Text>

                <View className="flex-row flex-wrap mt-2">
                  {item.tags?.slice(0, 2).map((tag, i) => (
                    <View key={i} className="bg-gray-700 px-2 py-1 rounded-full mr-1 mb-1">
                      <Text className="text-gray-300 text-xs">{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
