import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from '../src/store';
import { EntriesProvider } from '../src/context/EntriesContext';
import { UserProfileProvider } from '../src/context/UserProfileContext';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <EntriesProvider>
          <UserProfileProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              {/* detail otomatis terdaftar karena ada di app/detail/[id].tsx */}
              <Stack.Screen name="detail/[id]" options={{ title: 'Detail' }} />
              <Stack.Screen name="edit-profile" options={{ title: 'Edit Profil', headerShown: false }} />
              <Stack.Screen name="settings" options={{ title: 'Pengaturan', headerShown: false }} />
              <Stack.Screen name="help" options={{ title: 'Bantuan', headerShown: false }} />
            </Stack>
          </UserProfileProvider>
        </EntriesProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
