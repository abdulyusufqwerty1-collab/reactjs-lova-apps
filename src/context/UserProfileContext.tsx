import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  name: string;
  age: number;
  location: string;
  image: string;
  bio: string;
  interests: string[];
  stats: {
    likes: number;
    matches: number;
    views: number;
  };
  joinDate: string;
  verified: boolean;
}

interface UserProfileContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  isLoading: boolean;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

const PROFILE_STORAGE_KEY = '@user_profile';

const defaultProfile: UserProfile = {
  name: 'Anda',
  age: 25,
  location: 'Jakarta',
  image: 'https://picsum.photos/seed/user/200',
  bio: 'Saya suka traveling, musik, dan mencari jodoh yang seru! Suka olahraga dan fotografi.',
  interests: ['Traveling', 'Musik', 'Olahraga', 'Fotografi', 'Seni', 'Film'],
  stats: {
    likes: 42,
    matches: 8,
    views: 156
  },
  joinDate: 'Januari 2024',
  verified: true
};

export const useUserProfile = () => {
  const context = useContext(UserProfileContext);
  if (!context) {
    throw new Error('useUserProfile must be used within a UserProfileProvider');
  }
  return context;
};

interface UserProfileProviderProps {
  children: ReactNode;
}

export const UserProfileProvider: React.FC<UserProfileProviderProps> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [isLoading, setIsLoading] = useState(true);

  // Load profile from storage on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
        if (storedProfile) {
          const parsedProfile = JSON.parse(storedProfile);
          setProfile(parsedProfile);
        }
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      const updatedProfile = { ...profile, ...updates };
      setProfile(updatedProfile);

      // Save to AsyncStorage
      await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error saving profile:', error);
      throw error; // Re-throw to handle in component
    }
  };

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile, isLoading }}>
      {children}
    </UserProfileContext.Provider>
  );
};
