import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { Colors } from '../constants/Colors';
import { AppProvider } from '../contexts/AppContext';

export default function RootLayout() {
    return (
        <AppProvider>
            <View style={{ flex: 1, backgroundColor: Colors.background }}>
                <StatusBar style="light" />
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: Colors.background },
                        animation: 'slide_from_bottom',
                    }}
                >
                    <Stack.Screen name="index" />
                    <Stack.Screen name="loader" options={{ animation: 'fade' }} />
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
            </View>
        </AppProvider>
    );
}
