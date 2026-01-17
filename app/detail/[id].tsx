// di Home
import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router'; // ← dari expo-router
import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { useEntries } from '../../src/context/EntriesContext';

export default function DetailScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title?: string }>();
  const { getById, toggleFavorite, deleteEntry } = useEntries();
  const entry = getById(id!);

  // (opsional) refresh saat fokus
  useFocusEffect(React.useCallback(() => {
    // refreshFromStorage?.()
    return () => {};
  }, []));

  if (!entry) return <Text style={{ padding:16 }}>Not found</Text>;

  return (
    <>
      <Stack.Screen options={{ title: title ?? entry.title }} />
      <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
        <Image source={{ uri: entry.moodUri }} style={{ width:'100%', aspectRatio:16/9, borderRadius:12 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Image source={{ uri: 'https://picsum.photos/seed/man/100' }} style={{ width: 80, height: 80, borderRadius: 40 }} />
          <Text style={{ fontSize: 24, fontWeight: '700', textAlign: 'center' }}>💕</Text>
          <Image source={{ uri: 'https://picsum.photos/seed/woman/100' }} style={{ width: 80, height: 80, borderRadius: 40 }} />
        </View>
        <Text style={{ fontSize:20, fontWeight:'700', textAlign: 'center' }}>{entry.title} & {entry.date}</Text>
        <Text style={{ color:'#6B7280', textAlign: 'center' }}>Pasangan Ideal</Text>
        <Text style={{ textAlign: 'center' }}>{entry.preview}</Text>
        <View style={{ flexDirection:'row', gap:12 }}>
          <Pressable onPress={() => toggleFavorite(entry.id)} style={{ padding:10, borderWidth:1, borderRadius:10 }}>
            <Text>{entry.favorite ? '★ Unfavorite' : '☆ Favorite'}</Text>
          </Pressable>
          <Pressable onPress={() => deleteEntry(entry.id)} style={{ padding:10, backgroundColor:'#EF4444', borderRadius:10 }}>
            <Text style={{ color:'#fff' }}>Hapus</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

