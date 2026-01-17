import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserProfile } from '../../src/context/UserProfileContext';

export default function ProfileScreen() {
  const { profile } = useUserProfile();

  const menuItems = [
    {
      icon: 'person-outline',
      title: 'Edit Profil',
      subtitle: 'Ubah foto, bio, dan informasi',
      action: () => router.push('/edit-profile')
    },
    {
      icon: 'settings-outline',
      title: 'Pengaturan',
      subtitle: 'Privasi, notifikasi, dan preferensi',
      action: () => router.push('/settings')
    },
    {
      icon: 'shield-checkmark-outline',
      title: 'Verifikasi Akun',
      subtitle: 'Tingkatkan kepercayaan dengan verifikasi',
      action: () => Alert.alert('Verifikasi', 'Akun Anda sudah terverifikasi!')
    },
    {
      icon: 'help-circle-outline',
      title: 'Bantuan & Dukungan',
      subtitle: 'FAQ, kontak, dan panduan',
      action: () => router.push('/help')
    },
    {
      icon: 'information-circle-outline',
      title: 'Tentang Aplikasi',
      subtitle: 'Versi, syarat & ketentuan',
      action: () => Alert.alert('Tentang', 'Dating App v1.0\nTemukan jodoh impianmu!')
    },
    {
      icon: 'log-out-outline',
      title: 'Keluar',
      subtitle: 'Keluar dari akun Anda',
      action: () => Alert.alert('Keluar', 'Apakah Anda yakin ingin keluar?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Keluar', style: 'destructive', onPress: () => {
          Alert.alert('Berhasil', 'Anda telah keluar dari akun');
          router.replace('/');
        }}
      ])
    }
  ];

  return (
    <LinearGradient colors={['#FAD0C4', '#FFD1FF']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 20, textAlign: 'center' }}>
          👤 Profil Saya
        </Text>

        {/* Profile Header */}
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
              source={{ uri: profile.image }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                borderWidth: 3,
                borderColor: '#667eea',
              }}
            />
            {profile.verified && (
              <View style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                backgroundColor: '#4CAF50',
                borderRadius: 12,
                width: 24,
                height: 24,
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 2,
                borderColor: '#fff',
              }}>
                <Ionicons name="checkmark" size={14} color="#fff" />
              </View>
            )}
          </View>

          <View style={{ alignItems: 'center', marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#333' }}>
                {profile.name}, {profile.age}
              </Text>
              {profile.verified && (
                <Ionicons name="shield-checkmark" size={20} color="#4CAF50" style={{ marginLeft: 8 }} />
              )}
            </View>
            <Text style={{ fontSize: 16, color: '#666', marginBottom: 8 }}>
              📍 {profile.location}
            </Text>
            <Text style={{ fontSize: 14, color: '#777', textAlign: 'center', lineHeight: 20 }}>
              {profile.bio}
            </Text>
          </View>

          {/* Stats */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginBottom: 16 }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#667eea' }}>{profile.stats.likes}</Text>
              <Text style={{ fontSize: 12, color: '#666' }}>Suka</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#667eea' }}>{profile.stats.matches}</Text>
              <Text style={{ fontSize: 12, color: '#666' }}>Match</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#667eea' }}>{profile.stats.views}</Text>
              <Text style={{ fontSize: 12, color: '#666' }}>Dilihat</Text>
            </View>
          </View>

          <Text style={{ fontSize: 12, color: '#999' }}>
            Bergabung sejak {profile.joinDate}
          </Text>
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
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 12 }}>
            ❤️ Minat Saya
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {profile.interests.map((interest: string, index: number) => (
              <View key={index} style={{
                backgroundColor: '#E8F4FD',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                marginRight: 8,
                marginBottom: 8,
                borderWidth: 1,
                borderColor: '#667eea',
              }}>
                <Text style={{ fontSize: 14, color: '#667eea', fontWeight: '500' }}>
                  {interest}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu Items */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.action}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: index < menuItems.length - 1 ? 1 : 0,
                borderBottomColor: '#eee',
              }}
            >
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: '#f0f0f0',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16,
              }}>
                <Ionicons name={item.icon as any} size={20} color="#667eea" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
                  {item.title}
                </Text>
                <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                  {item.subtitle}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
