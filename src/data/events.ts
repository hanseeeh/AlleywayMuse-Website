export type EventPhoto = {
  src?: string;
  alt: string;
};

export type CoffeeEvent = {
  id: string;
  title: string;
  place: string;
  date: string;
  summary: string;
  photos: EventPhoto[];
};

export const events: CoffeeEvent[] = [];
