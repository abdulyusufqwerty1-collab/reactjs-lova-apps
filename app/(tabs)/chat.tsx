import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface MatchedPerson {
  id: string;
  name: string;
  age: number;
  image: string;
  isOnline: boolean;
  lastSeen?: string;
}

interface ChatConversation {
  id: string;
  name: string;
  age: number;
  image: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
}

export default function ChatScreen() {
  const matchedPeople: MatchedPerson[] = [
    {
      id: '1',
      name: 'Rina',
      age: 24,
      image: 'https://picsum.photos/seed/rina/200',
      isOnline: true,
    },
    {
      id: '2',
      name: 'Budi',
      age: 26,
      image: 'https://picsum.photos/seed/budi/200',
      isOnline: true,
    },
    {
      id: '3',
      name: 'Santi',
      age: 23,
      image: 'https://picsum.photos/seed/santi/200',
      isOnline: false,
      lastSeen: '2 jam yang lalu',
    },
    {
      id: '4',
      name: 'Doni',
      age: 27,
      image: 'https://picsum.photos/seed/doni/200',
      isOnline: false,
      lastSeen: '1 hari yang lalu',
    },
  ];

  const chatConversations: ChatConversation[] = [
    {
      id: '1',
      name: 'Maya',
      age: 23,
      image: 'https://picsum.photos/seed/maya/200',
      lastMessage: 'Halo! Bagaimana kabarmu hari ini?',
      timestamp: '10:30',
      unreadCount: 2,
      isOnline: true,
    },
    {
      id: '2',
      name: 'Alex',
      age: 25,
      image: 'https://picsum.photos/seed/alex/200',
      lastMessage: 'Kemarin foto travelingnya bagus banget!',
      timestamp: 'Kemarin',
      unreadCount: 0,
      isOnline: false,
    },
    {
      id: '3',
      name: 'Nina',
      age: 22,
      image: 'https://picsum.photos/seed/nina/200',
      lastMessage: 'Mau tanya tentang musik indie nih...',
      timestamp: '2 hari lalu',
      unreadCount: 1,
      isOnline: false,
    },
  ];

  const onlineMatches = matchedPeople.filter(person => person.isOnline);
  const offlineMatches = matchedPeople.filter(person => !person.isOnline);

  const renderMatchedPerson = ({ item }: { item: MatchedPerson }) => (
    <TouchableOpacity style={{
      alignItems: 'center',
      marginRight: 20,
      width: 70,
    }}>
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: item.image }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            borderWidth: 2,
            borderColor: item.isOnline ? '#4CAF50' : '#ddd',
          }}
        />
        {item.isOnline && (
          <View style={{
            position: 'absolute',
            bottom: 2,
            right: 2,
            width: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: '#4CAF50',
            borderWidth: 2,
            borderColor: '#fff',
          }} />
        )}
      </View>
      <Text style={{
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        marginTop: 4,
        textAlign: 'center',
      }}>
        {item.name}
      </Text>
      <Text style={{
        fontSize: 10,
        color: '#666',
        textAlign: 'center',
      }}>
        {item.age}th
      </Text>
    </TouchableOpacity>
  );

  const renderChatConversation = ({ item }: { item: ChatConversation }) => (
    <TouchableOpacity style={{
      backgroundColor: 'rgba(255,255,255,0.9)',
      borderRadius: 20,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
    }}>
      <View style={{ position: 'relative', marginRight: 16 }}>
        <Image
          source={{ uri: item.image }}
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
          }}
        />
        {item.isOnline && (
          <View style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#4CAF50',
            borderWidth: 2,
            borderColor: '#fff',
          }} />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
            {item.name}, {item.age}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', marginLeft: 8 }}>
            {item.timestamp}
          </Text>
        </View>
        <Text style={{
          fontSize: 14,
          color: '#555',
          marginBottom: 4,
        }} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      {item.unreadCount > 0 && (
        <View style={{
          backgroundColor: '#FF6B9D',
          borderRadius: 10,
          minWidth: 20,
          height: 20,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 6,
        }}>
          <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
            {item.unreadCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#FAD0C4', '#FFD1FF']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#333', marginBottom: 20, textAlign: 'center' }}>
          💬 Pesan
        </Text>

        {/* Matched People Section */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 16 }}>
            🔥 Orang yang Match
          </Text>

          {/* Online Matches */}
          {onlineMatches.length > 0 && (
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#666', marginBottom: 12 }}>
                Sedang Online
              </Text>
              <FlatList
                data={onlineMatches}
                keyExtractor={(item) => item.id}
                renderItem={renderMatchedPerson}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 4 }}
              />
            </View>
          )}

          {/* Offline Matches */}
          {offlineMatches.length > 0 && (
            <View>
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#666', marginBottom: 12 }}>
                Lainnya
              </Text>
              <FlatList
                data={offlineMatches}
                keyExtractor={(item) => item.id}
                renderItem={renderMatchedPerson}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 4 }}
              />
            </View>
          )}
        </View>

        {/* Chat Conversations Section */}
        <View>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 16 }}>
            💌 Percakapan
          </Text>

          {chatConversations.length === 0 ? (
            <View style={{ alignItems: 'center', marginTop: 50 }}>
              <Ionicons name="chatbubble-outline" size={80} color="#ccc" />
              <Text style={{ fontSize: 18, color: '#999', marginTop: 20, textAlign: 'center' }}>
                Belum ada percakapan
              </Text>
              <Text style={{ fontSize: 14, color: '#bbb', marginTop: 10, textAlign: 'center' }}>
                Mulai chat dengan orang yang match denganmu!
              </Text>
            </View>
          ) : (
            <FlatList
              data={chatConversations}
              keyExtractor={(item) => item.id}
              renderItem={renderChatConversation}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  messagesList: {
    flex: 1,
  },
  messagesContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  messageContainer: {
    maxWidth: '80%',
    marginVertical: 5,
    padding: 12,
    borderRadius: 18,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#FF9A8B',
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#fff',
  },
  aiMessageText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  inputContainer: {
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    backgroundColor: '#fff',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF9A8B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  replyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  replyPreview: {
    flex: 1,
    marginRight: 10,
  },
  replyLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 2,
  },
  replyText: {
    fontSize: 14,
    color: '#333',
  },
  cancelReplyButton: {
    padding: 5,
  },
});
