import { getCollection, type CollectionEntry } from "astro:content";
import { conference } from "@/data/conference";
import { program } from "@/data/program";

export type TalkEntry = CollectionEntry<"talks">;
export type SpeakerEntry = CollectionEntry<"speakers">;
export type RoomEntry = CollectionEntry<"rooms">;

export async function getConferenceContent() {
  const [talks, speakers, rooms] = await Promise.all([
    getCollection("talks"),
    getCollection("speakers"),
    getCollection("rooms")
  ]);

  const visibleTalks = talks.filter((entry) => !entry.data.hide);
  const visibleSpeakers = speakers.filter((entry) => !entry.data.hide);
  const visibleRooms = rooms.filter((entry) => !entry.data.hide);

  const speakerMap = new Map(visibleSpeakers.map((entry) => [entry.data.name, entry]));
  const roomMap = new Map(visibleRooms.map((entry) => [entry.data.name, entry]));
  const talkMap = new Map(visibleTalks.map((entry) => [entry.data.name, entry]));

  return {
    conference,
    program,
    talks: visibleTalks,
    speakers: visibleSpeakers.sort((a, b) => a.data.last_name.localeCompare(b.data.last_name)),
    rooms: visibleRooms.sort((a, b) => a.data.name.localeCompare(b.data.name)),
    speakerMap,
    roomMap,
    talkMap
  };
}

export async function getTalkWithRelations(slug: string) {
  const { talks, speakerMap } = await getConferenceContent();
  const talk = talks.find((entry) => entry.slug === slug);
  if (!talk) return null;

  return {
    talk,
    speakers: talk.data.speakers.map((name) => speakerMap.get(name)).filter(Boolean) as SpeakerEntry[]
  };
}

export async function getSpeakerWithRelations(slug: string) {
  const { speakers, talks } = await getConferenceContent();
  const speaker = speakers.find((entry) => entry.slug === slug);
  if (!speaker) return null;

  return {
    speaker,
    talks: talks.filter((talk) => talk.data.speakers.includes(speaker.data.name))
  };
}

export async function getRoomWithRelations(slug: string) {
  const { rooms, program, talkMap } = await getConferenceContent();
  const room = rooms.find((entry) => entry.slug === slug);
  if (!room) return null;

  const schedule = program.days.flatMap((day) =>
    day.rooms
      .filter((slotRoom) => slotRoom.name === room.data.name)
      .flatMap((slotRoom) =>
        slotRoom.talks.map((slot) => ({
          ...slot,
          date: day.date,
          day: day.name,
          talk: talkMap.get(slot.name) ?? null
        }))
      )
  );

  return { room, schedule };
}
