// src/store.ts
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { entriesApi } from './services/entriesApi';

export type Profile = {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  bio: string;
};

export type LikedProfile = Profile & {
  likedAt: string;
};

const profilesSlice = createSlice({
  name: 'profiles',
  initialState: {
    profiles: [
      {
        id: 1,
        name: 'Alex',
        age: 25,
        location: 'Jakarta',
        image: 'https://picsum.photos/seed/alex/200',
        bio: 'Suka traveling dan musik'
      },
      {
        id: 2,
        name: 'Maya',
        age: 23,
        location: 'Bandung',
        image: 'https://picsum.photos/seed/maya/200',
        bio: 'Mahasiswa desain grafis'
      },
      {
        id: 3,
        name: 'Rian',
        age: 27,
        location: 'Surabaya',
        image: 'https://picsum.photos/seed/rian/200',
        bio: 'Programmer yang suka olahraga'
      },
    ] as Profile[],
    likedProfiles: [
      {
        id: 1,
        name: 'Sari',
        age: 24,
        location: 'Jakarta',
        image: 'https://picsum.photos/seed/sari/200',
        bio: 'Pengusaha kreatif yang suka fotografi',
        likedAt: '2 jam yang lalu'
      },
      {
        id: 2,
        name: 'Dika',
        age: 26,
        location: 'Bandung',
        image: 'https://picsum.photos/seed/dika/200',
        bio: 'Dokter yang peduli kesehatan mental',
        likedAt: '5 jam yang lalu'
      },
      {
        id: 3,
        name: 'Nina',
        age: 22,
        location: 'Yogyakarta',
        image: 'https://picsum.photos/seed/nina/200',
        bio: 'Seniman digital dan ilustrator',
        likedAt: '1 hari yang lalu'
      },
    ] as LikedProfile[],
  },
  reducers: {
    likeProfile: (state, action) => {
      const profile = state.profiles.find(p => p.id === action.payload);
      if (profile) {
        state.likedProfiles.push({
          ...profile,
          likedAt: 'Baru saja'
        });
      }
    },
    removeLike: (state, action) => {
      state.likedProfiles = state.likedProfiles.filter(p => p.id !== action.payload);
    },
  },
});

export const { likeProfile, removeLike } = profilesSlice.actions;

export const store = configureStore({
  reducer: {
    profiles: profilesSlice.reducer,
    [entriesApi.reducerPath]: entriesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(entriesApi.middleware),
});

// Setup Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
