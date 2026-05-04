import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const newsApi = createApi({
  reducerPath: 'newsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://newsapi.org/v2/' }),
  endpoints: (builder) => ({
    getNews: builder.query({
      // Use your actual API key from newsapi.org here
query: (category) => `top-headlines?category=${category}&apiKey=60ddac57f58e44b1b4f025d43a940614`,
    }),
  }),
});

export const { useGetNewsQuery } = newsApi;