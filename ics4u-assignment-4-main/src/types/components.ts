export type Media = "movie" | "tv" | "person";

export type ImageCell = {
  id: number;
  imageUrl: string;
  primaryText?: string;
  secondaryText?: string;
  media?: Media;
  showId?: number;
  season?: number;
};
