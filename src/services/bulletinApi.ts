import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { mapBulletin } from "../utils";
import { RawBetEvent } from "../types/bulletin.types";

export const bulletinApi = createApi({
  reducerPath: "bulletinApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://nesine-case-study.onrender.com/",
  }),

  endpoints: (builder) => ({
    getBulletin: builder.query<any[], void>({
      query: () => "bets",
      transformResponse: (response: RawBetEvent[]) => {
        return mapBulletin(response);
      },
    }),
  }),
});

export const { useGetBulletinQuery } = bulletinApi;