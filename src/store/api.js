import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Basit örnek: backend yoksa '/' ile çalışır; gerçek API kökünü girin.
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => 'api/profile' // örnek endpoint
    })
    // ileride daha fazla endpoint ekleyin
  })
});

export const { useGetProfileQuery } = api;
