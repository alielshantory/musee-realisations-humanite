// Types for the data contract: .claude/skills/nuit-museum-engine/references/data-contract.md

export type Lang = "fr" | "en";
export type Scenario = "likely" | "hopeful" | "worst";

export interface Wing {
  id: string;
  name_fr: string;
  name_en: string;
  rooms: string[];
}

export interface RoomConfig {
  id: string;
  name_fr: string;
  name_en: string;
  wing: string;
  accent: string;
  icon: string;
  centerpiece: string | null;
  status: "planned" | "in_progress" | "ready";
}

export interface CrossRoom {
  id: string;
  rooms: string[];
  title_fr: string;
  title_en: string;
  years: number[];
  centerpiece: string | null;
  status: string;
}

export interface MuseumConfig {
  title_fr: string;
  title_en: string;
  default_lang: Lang;
  wings: Wing[];
  rooms: RoomConfig[];
  cross_room: CrossRoom[];
}

export interface Metric {
  name: string;
  value: number;
  unit: string;
}

export interface Milestone {
  id: string;
  domain: string;
  year: number;
  name: string;
  maker: string;
  theme: string;
  what_it_does: string;
  key_tech: string[];
  metrics: Metric[];
  limits: string[];
  impact: string;
  source: string;
  visual_description: string;
  status: "verified" | "to_check";
  image: string | null;
  image_credit: string | null;
  image_license: string | null;
  image_page: string | null;
  image_caption: string | null;
  image_note: string | null;
  name_fr?: string;
  what_it_does_fr?: string;
  impact_fr?: string;
  theme_fr?: string;
  // story-room imports
  data_point?: string;
  data_point_fr?: string;
  memory_note?: string;
  memory_note_fr?: string;
  text_source?: string;
}

export interface SeriesPoint {
  year: number;
  value: number;
  source: string;
  estimated?: boolean;
  note?: string;
}

export interface CurvePoint {
  year: number;
  likely: number;
  low: number;
  high: number;
}

export interface Series {
  domain: string;
  metric: string;
  label_en: string;
  label_fr: string;
  unit: string;
  unit_fr: string;
  better_when: "higher" | "lower";
  points: SeriesPoint[];
  projection: {
    method: string;
    models: Record<string, string>;
    targets: Record<string, { likely: number; range: [number, number] }>;
    curve: CurvePoint[];
  };
  chart_image: string | null;
}

export interface Projected {
  metric: string;
  value: number;
  unit: string;
  range: [number, number];
  year: number;
  method: string;
}

export interface Exhibit {
  id: string;
  domain: string;
  year: number;
  scenario: Scenario;
  title_fr: string;
  title_en: string;
  story_fr: string;
  story_en: string;
  projected: Projected[];
  based_on: string[];
  evolved_from_designs: string;
  breakthroughs_needed: string[];
  limits: string[];
  confidence: "low" | "medium" | "high";
  alt_text_fr: string;
  alt_text_en: string;
  scene: string;
  image: string | null;
  model: string | null;
  image_prompt: string;
  image_credit: string | null;
  label: string;
  kind?: "forecast" | "story";
  data_point?: string;
  data_point_fr?: string;
  memory_note?: string;
  memory_note_fr?: string;
  inspiration?: string;
  /** Music prompt for the memory synth, written by the team. */
  music_prompt?: string;
}

export interface Room extends RoomConfig {
  milestones: Milestone[];
  series: Series[];
  exhibits: Exhibit[];
  hasData: boolean;
}
