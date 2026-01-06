// app/screens/_layout.js
import { Stack } from "expo-router";

export default function ScreensLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Desativa header para todas as telas nesta pasta
        contentStyle: { backgroundColor: 'black' },
        animation: 'fade', // Animação suave
      }}
    >
      {/* Player FullScreen */}
      <Stack.Screen 
        name="FullScreenPlayer" 
        options={{
          presentation: 'fullScreenModal', // Abre como modal em tela cheia
          gestureEnabled: false, // Desativa gesto de voltar (você controla no botão X)
          animation: 'fade', // Animação de fade
        }}
      />
      

    </Stack>
  );
}