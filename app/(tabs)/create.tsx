import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../src/store/hooks';
import { selectAllLikedProfiles } from '../../src/features/entries/selectors';
import { removeLike } from '../../src/store';

export default function LikesScreen() {
  const likedProfiles = useAppSelector(selectAllLikedProfiles);
  const dispatch = useAppDispatch();

  return (
    <LinearGradient colors={['#FAD0C4', '#FFD1FF']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#333', marginBottom: 10, textAlign: 'center' }}>
          💕 Orang Yang Menyukaimu
        </Text>
        <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 }}>
          Orang-orang yang tertarik dengan profilmu
        </Text>

        {likedProfiles.length === 0 ? (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Ionicons name="heart-outline" size={80} color="#ccc" />
            <Text style={{ fontSize: 18, color: '#999', marginTop: 20, textAlign: 'center' }}>
              Belum ada yang menyukai profilmu
            </Text>
            <Text style={{ fontSize: 14, color: '#bbb', marginTop: 10, textAlign: 'center' }}>
              Tetap semangat! Profil yang menarik akan segera datang
            </Text>
          </View>
        ) : (
          likedProfiles.map((profile) => (
            <TouchableOpacity
              key={profile.id}
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: 20,
                padding: 16,
                marginBottom: 16,
                flexDirection: 'row',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 6,
              }}
            >
              <Image
                source={{ uri: profile.image }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  marginRight: 16,
                }}
              />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 18, fontWeight: '600', color: '#333' }}>
                    {profile.name}, {profile.age}
                  </Text>
                  <Ionicons name="heart" size={16} color="#FF6B9D" style={{ marginLeft: 8 }} />
                </View>
                <Text style={{ fontSize: 14, color: '#777', marginBottom: 4 }}>
                  📍 {profile.location}
                </Text>
                <Text style={{ fontSize: 14, color: '#555', marginBottom: 4 }}>
                  {profile.bio}
                </Text>
                <Text style={{ fontSize: 12, color: '#999' }}>
                  ❤️ Menyukai {profile.likedAt}
                </Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <TouchableOpacity
                  style={{
                    backgroundColor: '#FF6B9D',
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    borderRadius: 20,
                    marginBottom: 8,
                  }}
                  onPress={() => dispatch(removeLike(profile.id))}
                >
                  <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>Suka Balik</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{
                  backgroundColor: '#666',
                  paddingVertical: 6,
                  paddingHorizontal: 12,
                  borderRadius: 15,
                }}>
                  <Text style={{ color: '#fff', fontSize: 12 }}>Lihat Profil</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        )}

        {likedProfiles.length > 0 && (
          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#FF9A8B',
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 25,
                shadowColor: '#000',
                shadowOpacity: 0.2,
                shadowRadius: 5,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
                Lihat Semua
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}
