// Loads the museum registry and every domain folder. Nothing here names a domain:
// a new folder in src/data/domains/ appears in the museum automatically.
import config from "../data/museum.config.json";
import type { Exhibit, Milestone, MuseumConfig, Room, Series } from "./types";

export const museum = config as MuseumConfig;

const files = import.meta.glob<{ default: unknown }>("../data/domains/*/*.json", { eager: true });

function domainFile<T>(domain: string, name: string): T | undefined {
  const hit = files[`../data/domains/${domain}/${name}.json`];
  return hit ? (hit.default as T) : undefined;
}

export const rooms: Room[] = museum.rooms.map((r) => {
  const milestones = domainFile<Milestone[]>(r.id, "milestones") ?? [];
  return {
    ...r,
    milestones,
    series: domainFile<Series[]>(r.id, "series") ?? [],
    exhibits: domainFile<Exhibit[]>(r.id, "exhibits") ?? [],
    hasData: milestones.length > 0,
  };
});

export const roomById = (id: string | undefined) => rooms.find((r) => r.id === id);

export const exhibitById = (id: string | undefined) => {
  for (const r of rooms) {
    const e = r.exhibits.find((x) => x.id === id);
    if (e) return { room: r, exhibit: e };
  }
  return undefined;
};

export const stats = {
  rooms: rooms.length,
  roomsWithData: rooms.filter((r) => r.hasData).length,
  milestones: rooms.reduce((n, r) => n + r.milestones.length, 0),
  exhibits: rooms.reduce((n, r) => n + r.exhibits.length, 0),
  points: rooms.reduce((n, r) => n + r.series.reduce((m, s) => m + s.points.length, 0), 0),
};
