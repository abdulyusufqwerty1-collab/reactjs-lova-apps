import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function JelajahScreen() {
  const userInterests = ['Traveling', 'Musik', 'Olahraga', 'Fotografi'];

  const similarProfiles = [
    {
      id: 1,
      name: 'Rina',
      age: 24,
      location: 'Bandung',
      image: 'https://picsum.photos/seed/rina/200',
      bio: 'Fotografer traveling yang suka musik indie dan olahraga outdoor',
      interests: ['Fotografi', 'Traveling', 'Musik', 'Olahraga'],
      compatibility: 100
    },
    {
      id: 2,
      name: 'Budi',
      age: 26,
      location: 'Jakarta',
      image: 'https://picsum.photos/seed/budi/200',
      bio: 'Pemain musik dan fotografer yang suka traveling',
      interests: ['Musik', 'Fotografi', 'Traveling'],
      compatibility: 75
    },
    {
      id: 3,
      name: 'Santi',
      age: 23,
      location: 'Yogyakarta',
      image: 'https://picsum.photos/seed/santi/200',
      bio: 'Mahasiswa seni yang suka olahraga dan musik klasik',
      interests: ['Musik', 'Olahraga', 'Seni'],
      compatibility: 50
    },
    {
      id: 4,
      name: 'Doni',
      age: 27,
      location: 'Surabaya',
      image: 'https://picsum.photos/seed/doni/200',
      bio: 'Fotografer olahraga dan traveler',
      interests: ['Fotografi', 'Olahraga', 'Traveling'],
      compatibility: 75
    },
  ];

  const getMatchingInterests = (profileInterests: string[]) => {
    return profileInterests.filter((interest: string) => userInterests.includes(interest));
  };

  const getCompatibilityColor = (compatibility: number) => {
    if (compatibility >= 80) return '#4CAF50';
    if (compatibility >= 60) return '#FF9800';
    return '#FF5722';
  };

  return (
    <LinearGradient colors={['#FAD0C4', '#FFD1FF']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#333', marginBottom: 10, textAlign: 'center' }}>
          🧭 Jelajah
        </Text>
        <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 }}>
          Orang-orang dengan minat serupa denganmu
        </Text>

        <View style={{
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderRadius: 20,
          padding: 16,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 6,
        }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
            🎯 Minat Kamu
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {userInterests.map((interest, index) => (
              <View key={index} style={{
                backgroundColor: '#FFE4E1',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                marginRight: 8,
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#FF6B9D', fontWeight: '500' }}>
                  {interest}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {similarProfiles.map((profile) => {
          const matchingInterests = getMatchingInterests(profile.interests);
          return (
            <TouchableOpacity
              key={profile.id}
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: 20,
                padding: 16,
                marginBottom: 16,
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 6,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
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
                    <View style={{
                      backgroundColor: getCompatibilityColor(profile.compatibility),
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      borderRadius: 10,
                      marginLeft: 8,
                    }}>
                      <Text style={{ fontSize: 12, color: '#fff', fontWeight: '600' }}>
                        {profile.compatibility}%
                      </Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 14, color: '#777', marginBottom: 4 }}>
                    📍 {profile.location}
                  </Text>
                  <Text style={{ fontSize: 14, color: '#555', marginBottom: 8 }}>
                    {profile.bio}
                  </Text>
                  {matchingInterests.length > 0 && (
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                      <Text style={{ fontSize: 12, color: '#666', marginRight: 4 }}>Minat sama:</Text>
                      {matchingInterests.map((interest, index) => (
                        <View key={index} style={{
                          backgroundColor: '#E8F5E8',
                          paddingHorizontal: 8,
                          paddingVertical: 2,
                          borderRadius: 10,
                          marginRight: 4,
                          marginBottom: 2,
                        }}>
                          <Text style={{ fontSize: 12, color: '#4CAF50', fontWeight: '500' }}>
                            {interest}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
                <TouchableOpacity style={{ marginLeft: 10 }}>
                  <Ionicons name="heart-outline" size={24} color="#FF8BA7" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}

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
              Cari Lebih Banyak
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
