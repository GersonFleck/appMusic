// screens/FullScreenPlayer.jsx
import Entypo from '@expo/vector-icons/Entypo';
import { Asset } from 'expo-asset';
import { Audio } from 'expo-av';
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import gifData from "../data/data.js";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function FullScreenPlayer() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const gifs = gifData?.gifs || [];
  const gif = gifs.find(item => String(item.id) === String(id));

  const soundRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [gifDuration] = useState(gif?.duration || 60);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [audioLoading, setAudioLoading] = useState(true);
  const [audioError, setAudioError] = useState(null);

  // Carregar áudio
  useEffect(() => {
    let isMounted = true;
    let soundInstance = null;

    const loadAudio = async () => {
      try {
        if (!isMounted) return;
        
        console.log('🎵 Carregando áudio...');
        setAudioLoading(true);
        setAudioError(null);
        
        let finalUri = gif.musicUrl;
        
        // Se for um número (asset local), converter para URI
        if (typeof gif.musicUrl === 'number') {
          console.log('🎵 É um asset local, convertendo...');
          const asset = Asset.fromModule(gif.musicUrl);
          await asset.downloadAsync();
          finalUri = asset.localUri;
        }

        // Configurar modo de áudio
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false
        });

        // Criar e carregar o som
        const { sound } = await Audio.Sound.createAsync(
          { uri: finalUri },
          { 
            shouldPlay: true,
            isLooping: false, // SEM loop automático
            progressUpdateIntervalMillis: 100,
            volume: 1.0
          }
        );
        
        soundInstance = sound;
        soundRef.current = sound;
        
        // Obter duração
        const soundStatus = await sound.getStatusAsync();
        if (soundStatus.isLoaded) {
          const audioDurationSec = soundStatus.durationMillis / 1000;
          console.log('🎵 Áudio carregado. Duração:', audioDurationSec, 'segundos');
          
          if (isMounted) {
            setAudioDuration(audioDurationSec);
            setAudioLoading(false);
            setIsPlaying(true);
          }
        }

        // Configurar listener para atualizar tempo
        sound.setOnPlaybackStatusUpdate((playbackStatus) => {
          if (playbackStatus.isLoaded) {
            const position = playbackStatus.positionMillis / 1000;
            const totalDuration = playbackStatus.durationMillis / 1000;
            
            if (isMounted) {
              setCurrentTime(position);
              
              // Atualizar progresso baseado na duração do GIF
              if (gifDuration > 0) {
                const newProgress = position / gifDuration;
                setProgress(Math.min(newProgress, 1));
                
                // Parar quando atingir o tempo do GIF
                // if (position >= gifDuration && isPlaying) {
                //   console.log(' Tempo do GIF alcançado, pausando...');
                //   setIsPlaying(false);
                //   sound.pauseAsync();
                // }
              }
            }
            
            if (playbackStatus.didJustFinish) {
              console.log('🎵 Áudio terminou completamente');
              if (isMounted) {
                setIsPlaying(false);
                // Reiniciar para o início
                sound.setPositionAsync(0);
              }
            }
          }
          
          if (playbackStatus.error) {
            console.error('🎵 Erro no playback:', playbackStatus.error);
            if (isMounted) {
              setAudioError(playbackStatus.error);
            }
          }
        });

      } catch (error) {
        console.error('🎵 Erro ao carregar áudio:', error);
        if (isMounted) {
          setAudioError(error.message);
          setAudioLoading(false);
        }
      }
    };

    if (gif) {
      loadAudio();
    }

    return () => {
      isMounted = false;
      
      // Limpar som
      if (soundInstance) {
        console.log('🎵 Descarregando áudio...');
        soundInstance.unloadAsync();
      }
      
      // Limpar referência
      soundRef.current = null;
    };
  }, [gif?.musicUrl, gifDuration]);

  // Controlar play/pause
  useEffect(() => {
    const controlPlayback = async () => {
      if (!soundRef.current || audioLoading) return;
      
      try {
        if (isPlaying) {
          console.log('🎵 Iniciando reprodução...');
          await soundRef.current.playAsync();
        } else {
          console.log('🎵 Pausando...');
          await soundRef.current.pauseAsync();
        }
      } catch (error) {
        console.error('🎵 Erro no playback:', error);
        setAudioError(error.message);
      }
    };

    controlPlayback();
  }, [isPlaying, audioLoading]);

  // Timer para esconder controles automaticamente
  // useEffect(() => {
  //   let timer;
  //   if (showControls) {
  //     timer = setTimeout(() => {
  //       setShowControls(false);
  //     }, 3000);
  //   }
  //   return () => clearTimeout(timer);
  // }, [showControls]);

  // Esconder StatusBar
  useEffect(() => {
    StatusBar.setHidden(true);
    return () => StatusBar.setHidden(false);
  }, []);

  // Toggle para mostrar/esconder controles
  const toggleControls = () => {
    setShowControls(!showControls);
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    console.log('🎵 Toggling play/pause. Estado atual:', isPlaying);
    setIsPlaying(!isPlaying);
    setShowControls(true);
  };

  // Reiniciar áudio
  const restartAudio = async () => {
    if (!soundRef.current || audioLoading) return;
    
    try {
      console.log('🎵 Reiniciando áudio...');
      await soundRef.current.setPositionAsync(0);
      setCurrentTime(0);
      setProgress(0);
      
      if (!isPlaying) {
        setIsPlaying(true);
      } else {
        await soundRef.current.playAsync();
      }
      
      setShowControls(true);
    } catch (error) {
      console.error('🎵 Erro ao reiniciar:', error);
    }
  };

  // Formatar tempo
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Calcular se o áudio já terminou
  const isAudioFinished = currentTime >= gifDuration;

  // Proteção: se não existir GIF
  if (!gif) {
    return (
      <View className="flex-1 bg-black items-center justify-center p-5">
        <View className="items-center">
          <View className="text-center">
            <Text className="text-white text-lg font-semibold mb-3">⚠️ GIF não encontrado</Text>
            <Text className="text-gray-400 text-sm mb-5">ID recebido: {String(id)}</Text>
            <TouchableOpacity
              onPress={() => router.back()}
              className="mt-5 px-6 py-3 bg-purple-600 rounded-lg"
            >
              <Text  className="text-white text-base font-medium">Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <StatusBar hidden={true} />

      {/* Área tocável para mostrar/esconder controles */}
      <TouchableOpacity 
        className="absolute top-0 left-0 right-0 bottom-0 z-10"
        onPress={toggleControls}
        activeOpacity={1}
      />

      {/* GIF em tela cheia */}
      <View className="absolute top-0 left-0 right-0 bottom-0">
        <Image 
          source={gif.fullUrl} 
          className="w-full h-full"
          resizeMode="cover"
        />
        
        {/* Dica para tocar na tela */}
        {!showControls && (
          <View className="absolute top-1/2 left-1/2 -translate-x-15 -translate-y-5 bg-black/70 px-5 py-3 rounded-2xl z-5 opacity-70">
            <Text className="text-white text-xs text-center">Toque para mostrar controles</Text>
          </View>
        )}
      </View>

      {/* Overlay superior com título */}
      {showControls && (
        <View 
          className="absolute top-10 left-0 right-0 bg-black/85 pt-15 pb-5 px-4 z-20 items-center"
          style={{
            opacity: showControls ? 1 : 0,
            transform: [{ translateY: showControls ? 0 : -100 }]
          }}
        >
          <Text
            className="text-white text-xl font-bold mb-1"
            numberOfLines={1}
          >
            {gif.title}
          </Text>

        </View>
      )}

      {/* Botão de voltar */}
      <TouchableOpacity 
        onPress={() => {
          // Pausar áudio antes de voltar
          if (soundRef.current) {
            soundRef.current.pauseAsync();
          }
          router.back();
        }} 
        className="absolute top-12 right-4 bg-black/70 w-12 h-12 rounded-24 items-center justify-center border border-white/20 z-30"
        style={{ opacity: showControls ? 1 : 0.5 }}
        activeOpacity={0.6}
      >
        <Entypo name="cross" size={22} color="white" />
      </TouchableOpacity>

      {/* Overlay inferior com controles */}
      {showControls && (
        <View 
          className="absolute bottom-0 left-0 right-0 bg-black/90 pt-5 pb-6 px-4 rounded-t-3xl z-20"
          style={{
            opacity: showControls ? 1 : 0,
            transform: [{ translateY: showControls ? 0 : 200 }]
          }}
        >
          {/* Status do Áudio */}
          <View className="bg-gray-900/70 p-4 rounded-xl mt-2">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-white font-medium">Trilha sonora</Text>
              
              <TouchableOpacity 
                onPress={togglePlayPause}
                className="w-8 h-8 bg-purple-600 rounded-full items-center justify-center"
              >
                {isPlaying ? (
                  <Entypo name="controller-paus" size={15} color="white" />
                ) : (
                  <Entypo name="controller-play" size={15} color="white" />
                )}
              </TouchableOpacity>
            </View>
            
            {/* Barra de progresso do áudio */}
            <View className="mb-2">
              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-400 text-xs">
                  {formatTime(currentTime)}
                </Text>
                <Text className="text-gray-400 text-xs">
                  {formatTime(audioDuration)}
                </Text>
              </View>
              
              <View className="h-1 bg-gray-800 rounded-full overflow-hidden">
                <View 
                  className="h-full bg-purple-600 rounded-full"
                  style={{ width: `${(currentTime / audioDuration) * 100}%` }}
                />
              </View>
            </View>
            
            {/* Status de loading/error */}
            {audioLoading && (
              <View className="bg-gray-900/50 p-3 rounded-lg mt-2">
                <View className="flex-row items-center">
                  <View className="w-3 h-3 bg-blue-500 rounded-full animate-pulse mr-3" />
                  <Text className="text-gray-300">Preparando áudio...</Text>
                </View>
              </View>
            )}
            
            {audioError && (
              <View className="bg-red-900/30 p-3 rounded-lg mt-2">
                <Text className="text-red-300">🎵 Erro no áudio</Text>
              </View>
            )}
            
            {!audioLoading && !audioError && (
              <Text className="text-gray-500 text-xs text-center mt-2">
                {isAudioFinished ? 'Áudio finalizado' : 'Áudio sincronizado com GIF'}
              </Text>
            )}
          </View>
        </View>
      )}
    </View>
  );
}