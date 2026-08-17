export type ConferenceLink = {
  name?: string;
  relative_url?: string;
  absolute_url?: string;
  file?: string;
  video?: string;
  disabled?: boolean;
  iframe?: boolean;
  icon?: string;
  live?: boolean;
  name_inactive?: string;
  pwa_hide?: boolean;
  menu?: ConferenceLink[];
};

export type ConferenceConfig = {
  title: string;
  description: string;
  lang: string;
  tz: string;
  venue: {
    name: string;
    address: string[];
    map_embed_url?: string;
  };
  navigation: {
    links: ConferenceLink[];
    logo?: {
      name: string;
      url: string;
      img?: string;
      img_dark?: string;
    };
  };
  talks: {
    tracks: Array<{ name: string; color: string }>;
    tags: Array<{ name: string; icon?: string }>;
  };
  homepage: {
    date: string;
    location: string;
    intro: string;
    cta: ConferenceLink[];
  };
};

import { currentMeeting } from "@/data/meetings";

export const conference: ConferenceConfig = currentMeeting.conference;
