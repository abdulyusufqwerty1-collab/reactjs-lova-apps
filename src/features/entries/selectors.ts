import { createSelector } from '@reduxjs/toolkit';
import type { RootState, Profile, LikedProfile } from '../../store';

const selectProfiles = (state: RootState) => state.profiles.profiles;
const selectLikedProfiles = (state: RootState) => state.profiles.likedProfiles;

export const selectAllProfiles = selectProfiles;
export const selectAllLikedProfiles = selectLikedProfiles;

export const makeSelectFilteredProfiles = (q: string) => createSelector(
  [selectProfiles],
  (profiles: Profile[]) => profiles.filter(profile =>
    profile.name.toLowerCase().includes(q.toLowerCase()) ||
    profile.bio.toLowerCase().includes(q.toLowerCase())
  )
);
