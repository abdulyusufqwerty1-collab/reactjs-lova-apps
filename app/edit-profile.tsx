import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserProfile } from '../src/context/UserProfileContext';

export default function EditProfileScreen() {
  const { profile, updateProfile } = useUserProfile();

  const [profileData, setProfileData] = useState({
    name: profile.name,
    age: profile.age.toString(),
    location: profile.location,
    bio: profile.bio,
    interests: [...profile.interests]
  });

  const [newInterest, setNewInterest] = useState('');

  const handleSave = async () => {
    // Validate required fields
    if (!profileData.name.trim()) {
      Alert.alert('Error', 'Nama tidak boleh kosong');
      return;
    }

    if (!profileData.age.trim() || isNaN(Number(profileData.age))) {
      Alert.alert('Error', 'Umur harus berupa angka');
      return;
    }

    if (!profileData.location.trim()) {
      Alert.alert('Error', 'Lokasi tidak boleh kosong');
      return;
    }

    try {
      // Automatically save the profile data to file/storage
      await updateProfile({
        name: profileData.name.trim(),
        age: Number(profileData.age),
        location: profileData.location.trim(),
        bio: profileData.bio.trim(),
        interests: profileData.interests
      });

      // Show success message and navigate back to profile
      Alert.alert('Berhasil', 'Profil berhasil diperbarui dan disimpan!', [
        {
          text: 'OK',
          onPress: () => router.replace('/(tabs)/two') // Navigate directly to profile tab
        }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan profil. Silakan coba lagi.');
    }
  };

  const addInterest = () => {
    if (newInterest.trim() && !profileData.interests.includes(newInterest.trim())) {
      setProfileData(prev => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setProfileData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.2)',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>
            Edit Profil
          </Text>
        </View>

        {/* Profile Picture */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          alignItems: 'center',
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          <View style={{ position: 'relative', marginBottom: 16 }}>
            <Image
              source={{ uri: 'https://picsum.photos/seed/user/200' }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                borderWidth: 3,
                borderColor: '#667eea',
              }}
            />
            <TouchableOpacity style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              backgroundColor: '#667eea',
              borderRadius: 20,
              width: 40,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: 3,
              borderColor: '#fff',
            }}>
              <Ionicons name="camera" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={{
            backgroundColor: '#667eea',
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 25,
          }}>
            <Text style={{ color: '#fff', fontWeight: '600' }}>Ubah Foto</Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
              Nama
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={profileData.name}
              onChangeText={(text) => setProfileData(prev => ({ ...prev, name: text }))}
              placeholder="Masukkan nama Anda"
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
              Umur
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={profileData.age}
              onChangeText={(text) => setProfileData(prev => ({ ...prev, age: text }))}
              placeholder="Masukkan umur Anda"
              keyboardType="numeric"
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
              Lokasi
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={profileData.location}
              onChangeText={(text) => setProfileData(prev => ({ ...prev, location: text }))}
              placeholder="Masukkan lokasi Anda"
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
              Bio
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
                height: 80,
                textAlignVertical: 'top',
              }}
              value={profileData.bio}
              onChangeText={(text) => setProfileData(prev => ({ ...prev, bio: text }))}
              placeholder="Ceritakan tentang diri Anda"
              multiline
              maxLength={200}
            />
            <Text style={{ fontSize: 12, color: '#666', textAlign: 'right', marginTop: 4 }}>
              {profileData.bio.length}/200
            </Text>
          </View>
        </View>

        {/* Interests */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 16 }}>
            ❤️ Minat Saya
          </Text>

          <View style={{ flexDirection: 'row', marginBottom: 16 }}>
            <TextInput
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
                marginRight: 8,
              }}
              value={newInterest}
              onChangeText={setNewInterest}
              placeholder="Tambah minat baru"
            />
            <TouchableOpacity
              onPress={addInterest}
              style={{
                backgroundColor: '#667eea',
                paddingHorizontal: 16,
                borderRadius: 10,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {profileData.interests.map((interest, index) => (
              <View key={index} style={{
                backgroundColor: '#E8F4FD',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                marginRight: 8,
                marginBottom: 8,
                borderWidth: 1,
                borderColor: '#667eea',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Text style={{ fontSize: 14, color: '#667eea', fontWeight: '500', marginRight: 8 }}>
                  {interest}
                </Text>
                <TouchableOpacity onPress={() => removeInterest(interest)}>
                  <Ionicons name="close" size={16} color="#667eea" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: '#4CAF50',
            paddingVertical: 16,
            borderRadius: 25,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 5,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>
            Simpan Perubahan
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}
