import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function HelpScreen() {
  const faqs = [
    {
      question: 'Bagaimana cara mencari pasangan?',
      answer: 'Gunakan tab Jelajah untuk melihat profil orang lain. Swipe kanan untuk suka, swipe kiri untuk lewati. Jika ada match, Anda bisa mulai chat.'
    },
    {
      question: 'Apa itu match?',
      answer: 'Match terjadi ketika Anda dan orang lain saling menyukai profil masing-masing. Setelah match, Anda bisa mulai mengobrol.'
    },
    {
      question: 'Bagaimana cara mengubah foto profil?',
      answer: 'Pergi ke menu Profil > Edit Profil > Ubah Foto. Pilih foto dari galeri atau ambil foto baru.'
    },
    {
      question: 'Apakah data saya aman?',
      answer: 'Ya, kami menggunakan enkripsi untuk melindungi data pribadi Anda. Kebijakan privasi kami dapat dibaca di menu Tentang.'
    },
    {
      question: 'Bagaimana cara menghapus akun?',
      answer: 'Pergi ke Pengaturan > Hapus Akun. Perlu diingat bahwa tindakan ini tidak dapat dibatalkan.'
    },
    {
      question: 'Apa yang harus dilakukan jika ada masalah?',
      answer: 'Hubungi tim dukungan kami melalui email support@datingapp.com atau gunakan fitur chat dalam aplikasi.'
    }
  ];

  const contactMethods = [
    {
      icon: 'mail-outline',
      title: 'Email Support',
      subtitle: 'support@datingapp.com',
      action: () => Linking.openURL('mailto:support@datingapp.com')
    },
    {
      icon: 'logo-whatsapp',
      title: 'WhatsApp',
      subtitle: '+62 812-3456-7890',
      action: () => Linking.openURL('https://wa.me/6281234567890')
    },
    {
      icon: 'call-outline',
      title: 'Telepon',
      subtitle: '021-1234-5678',
      action: () => Linking.openURL('tel:+622112345678')
    }
  ];

  const handleReportIssue = () => {
    // Here you would typically open a report form or email
    Linking.openURL('mailto:report@datingapp.com?subject=Laporan Masalah');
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
            Bantuan & Dukungan
          </Text>
        </View>

        {/* Quick Actions */}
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
            🚀 Aksi Cepat
          </Text>

          <TouchableOpacity
            onPress={handleReportIssue}
            style={{
              backgroundColor: '#FF6B9D',
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 25,
              marginBottom: 12,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Ionicons name="flag-outline" size={20} color="#fff" style={{ marginRight: 12 }} />
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
              Laporkan Masalah
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Linking.openURL('mailto:feedback@datingapp.com')}
            style={{
              backgroundColor: '#4CAF50',
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 25,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Ionicons name="bulb-outline" size={20} color="#fff" style={{ marginRight: 12 }} />
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
              Berikan Saran
            </Text>
          </TouchableOpacity>
        </View>

        {/* FAQ */}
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
            ❓ Pertanyaan Umum (FAQ)
          </Text>

          {faqs.map((faq, index) => (
            <View key={index} style={{
              marginBottom: 16,
              paddingBottom: 16,
              borderBottomWidth: index < faqs.length - 1 ? 1 : 0,
              borderBottomColor: '#eee',
            }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 }}>
                {faq.question}
              </Text>
              <Text style={{ fontSize: 14, color: '#666', lineHeight: 20 }}>
                {faq.answer}
              </Text>
            </View>
          ))}
        </View>

        {/* Contact Methods */}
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
            📞 Hubungi Kami
          </Text>

          {contactMethods.map((contact, index) => (
            <TouchableOpacity
              key={index}
              onPress={contact.action}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: index < contactMethods.length - 1 ? 1 : 0,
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
                <Ionicons name={contact.icon as any} size={20} color="#667eea" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
                  {contact.title}
                </Text>
                <Text style={{ fontSize: 12, color: '#666', marginTop: 2 }}>
                  {contact.subtitle}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 16 }}>
            ℹ️ Tentang Aplikasi
          </Text>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 4 }}>
              Dating App v1.0
            </Text>
            <Text style={{ fontSize: 14, color: '#666' }}>
              Temukan jodoh impian Anda dengan mudah dan aman.
            </Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TouchableOpacity
              onPress={() => Linking.openURL('https://datingapp.com/privacy')}
              style={{
                backgroundColor: '#667eea',
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 20,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                Kebijakan Privasi
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Linking.openURL('https://datingapp.com/terms')}
              style={{
                backgroundColor: '#667eea',
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 20,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                Syarat & Ketentuan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
