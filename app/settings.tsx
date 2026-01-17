import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: {
      newMatches: true,
      messages: true,
      likes: true,
      reminders: false,
    },
    privacy: {
      showOnlineStatus: true,
      showLocation: true,
      showAge: true,
      showInterests: true,
    },
    account: {
      emailNotifications: true,
      pushNotifications: true,
      soundEffects: true,
    }
  });

  const updateSetting = (category: string, setting: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const handleLogout = () => {
    Alert.alert(
      'Keluar',
      'Apakah Anda yakin ingin keluar dari akun?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: () => {
            // Here you would typically clear user session
            Alert.alert('Berhasil', 'Anda telah keluar dari akun');
            router.replace('/');
          }
        }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Hapus Akun',
      'Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Akun Dihapus', 'Akun Anda telah dihapus permanen');
            router.replace('/');
          }
        }
      ]
    );
  };

  const SettingItem = ({ title, subtitle, value, onValueChange, icon }: any) => (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    }}>
      <View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
      }}>
        <Ionicons name={icon} size={20} color="#667eea" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
          {title}
        </Text>
        {subtitle && (
          <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
            {subtitle}
          </Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#ccc', true: '#667eea' }}
        thumbColor={value ? '#fff' : '#f4f3f4'}
      />
    </View>
  );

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
            Pengaturan
          </Text>
        </View>

        {/* Notifications */}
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
            🔔 Notifikasi
          </Text>

          <SettingItem
            title="Match Baru"
            subtitle="Dapatkan notifikasi saat ada match baru"
            value={settings.notifications.newMatches}
            onValueChange={(value: boolean) => updateSetting('notifications', 'newMatches', value)}
            icon="heart-outline"
          />

          <SettingItem
            title="Pesan Baru"
            subtitle="Notifikasi untuk pesan masuk"
            value={settings.notifications.messages}
            onValueChange={(value: boolean) => updateSetting('notifications', 'messages', value)}
            icon="chatbubble-outline"
          />

          <SettingItem
            title="Suka"
            subtitle="Notifikasi saat seseorang menyukai profil Anda"
            value={settings.notifications.likes}
            onValueChange={(value: boolean) => updateSetting('notifications', 'likes', value)}
            icon="thumbs-up-outline"
          />

          <SettingItem
            title="Pengingat"
            subtitle="Pengingat untuk melengkapi profil"
            value={settings.notifications.reminders}
            onValueChange={(value: boolean) => updateSetting('notifications', 'reminders', value)}
            icon="time-outline"
          />
        </View>

        {/* Privacy */}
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
            🔒 Privasi
          </Text>

          <SettingItem
            title="Status Online"
            subtitle="Tampilkan kapan Anda sedang online"
            value={settings.privacy.showOnlineStatus}
            onValueChange={(value: boolean) => updateSetting('privacy', 'showOnlineStatus', value)}
            icon="eye-outline"
          />

          <SettingItem
            title="Lokasi"
            subtitle="Tampilkan lokasi Anda kepada orang lain"
            value={settings.privacy.showLocation}
            onValueChange={(value: boolean) => updateSetting('privacy', 'showLocation', value)}
            icon="location-outline"
          />

          <SettingItem
            title="Umur"
            subtitle="Tampilkan umur Anda di profil"
            value={settings.privacy.showAge}
            onValueChange={(value: boolean) => updateSetting('privacy', 'showAge', value)}
            icon="calendar-outline"
          />

          <SettingItem
            title="Minat"
            subtitle="Tampilkan minat Anda kepada orang lain"
            value={settings.privacy.showInterests}
            onValueChange={(value: boolean) => updateSetting('privacy', 'showInterests', value)}
            icon="heart-outline"
          />
        </View>

        {/* Account */}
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
            👤 Akun
          </Text>

          <SettingItem
            title="Email Notifikasi"
            subtitle="Kirim notifikasi ke email"
            value={settings.account.emailNotifications}
            onValueChange={(value: boolean) => updateSetting('account', 'emailNotifications', value)}
            icon="mail-outline"
          />

          <SettingItem
            title="Push Notifikasi"
            subtitle="Notifikasi push di perangkat"
            value={settings.account.pushNotifications}
            onValueChange={(value: boolean) => updateSetting('account', 'pushNotifications', value)}
            icon="notifications-outline"
          />

          <SettingItem
            title="Efek Suara"
            subtitle="Suara untuk interaksi aplikasi"
            value={settings.account.soundEffects}
            onValueChange={(value: boolean) => updateSetting('account', 'soundEffects', value)}
            icon="volume-high-outline"
          />
        </View>

        {/* Account Actions */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: 1,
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
              <Ionicons name="log-out-outline" size={20} color="#FF9800" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FF9800' }}>
                Keluar
              </Text>
              <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                Keluar dari akun Anda
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDeleteAccount}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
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
              <Ionicons name="trash-outline" size={20} color="#F44336" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#F44336' }}>
                Hapus Akun
              </Text>
              <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                Hapus akun secara permanen
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
