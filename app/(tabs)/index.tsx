import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../src/store/hooks';
import { selectAllProfiles } from '../../src/features/entries/selectors';
import { likeProfile } from '../../src/store';

export default function HomeScreen() {
  const profiles = useAppSelector(selectAllProfiles);
  const dispatch = useAppDispatch();

  return (
    <LinearGradient colors={['#FAD0C4', '#FFD1FF']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 35, fontWeight: '700', color: '#333', marginBottom: 20, textAlign: 'center' }}>
          💕 Lova
        </Text>
        <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 }}>
          Temukan orang-orang menarik di sekitarmu
        </Text>

        {profiles.map((profile) => (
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
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#333' }}>
                {profile.name}, {profile.age}
              </Text>
              <Text style={{ fontSize: 14, color: '#777', marginBottom: 4 }}>
                📍 {profile.location}
              </Text>
              <Text style={{ fontSize: 14, color: '#555' }}>
                {profile.bio}
              </Text>
            </View>
            <TouchableOpacity
              style={{ marginLeft: 10 }}
              onPress={() => dispatch(likeProfile(profile.id))}
            >
              <Ionicons name="heart-outline" size={24} color="#FF8BA7" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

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
              Lihat Lebih Banyak
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
