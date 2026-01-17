// src/services/entriesApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const entriesApi = createApi({
  reducerPath: 'entriesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.example.com' }),
  tagTypes: ['Entries', 'Entry'],
  endpoints: (builder) => ({
    list: builder.query({
      query: () => '/entries',
      providesTags: ['Entries'],
    }),
    create: builder.mutation({
      query: (body) => ({ url: '/entries', method: 'POST', body }),
      invalidatesTags: ['Entries'],
    }),
    update: builder.mutation({
      query: ({ id, changes }) => ({
        url: `/entries/${id}`,
        method: 'PATCH',
        body: changes,
      }),
      invalidatesTags: (_result, _error, arg) => [{ type: 'Entry', id: arg.id }],
    }),
    remove: builder.mutation({
      query: (id) => ({ url: `/entries/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Entries'],
    }),
  }),
});

// Export hooks agar bisa dipakai di komponen (useListQuery, useCreateMutation, dll)
export const { 
  useListQuery, 
  useCreateMutation, 
  useUpdateMutation, 
  useRemoveMutation 
} = entriesApi;