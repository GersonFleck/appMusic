import { Stack } from "expo-router/stack";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#000000",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        headerShown: false, // Adiciona isso GLOBALMENTE
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false 
        }} 
      />
      
      <Stack.Screen 
        name="screens" 
        options={{ 
          headerShown: false 
        }} 
      />
    </Stack>
  );
}