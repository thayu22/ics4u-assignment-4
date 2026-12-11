export type MediaResponse = {
  id: number;
  backdrop_path: string;
  poster_path: string;
  title: string;
  tagline: string;
  release_date: string;
  runtime: number;
  genres: Array<{
    name: string;
  }>;
  vote_average: number;
  name: string;
  first_air_date: string;
  status: string;
  number_of_seasons: number;
  number_of_episodes: number;
  overview: string;
};

export type ListsResponse = {
  results: Array<{
    id: number;
    poster_path: string;
    backdrop_path: string;
    original_title: string;
    original_name: string;
    release_date: string;
    first_air_date: string;
  }>;
  total_pages: number;
};

export type CreditsResponse = {
  cast: Array<{
    id: number;
    title: string;
    name: string;
    poster_path: string;
    profile_path: string;
    character: string;
    release_date: string;
  }>;
};

export type PersonResponse = {
  id: number;
  name: string;
  place_of_birth: string;
  birthday: string;
  deathday: string;
  biography: string;
  profile_path: string;
  known_for_department: string;
};

export type ImagesResponse = {
  id: number;
  profiles: Array<{
    file_path: string;
  }>;
};

export type SeasonsResponse = {
  name: string;
  seasons: Array<{
    id: number;
    name: string;
    poster_path: string;
    season_number: number;
    air_date: string;
  }>;
};

export type SeasonResponse = {
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  air_date: string;
  episodes: Array<{
    id: number;
    name: string;
    overview: string;
    still_path: string;
    episode_number: number;
    air_date: string;
  }>;
};

export type ReviewsResponse = {
  results: Array<{
    id: string;
    author: string;
    content: string;
  }>;
};

export type VideosResponse = {
  results: Array<{
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
  }>;
};

export type SearchResponse = {
  results: Array<{
    id: number;
    title: string;
    name: string;
    poster_path: string;
    profile_path: string;
    release_date: string;
    first_air_date: string;
  }>;
  total_pages: number;
  total_results: number;
};
