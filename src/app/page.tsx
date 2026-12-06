import fs from "node:fs";
import path from "node:path";
import AudioPlayer from "@/components/AudioPlayer/AudioPlayer";
import { TrackType } from "@/types/TrackType";

export default function Home() {
  const audioDirectory = path.join(process.cwd(), "public", "audio");

  const basePath =
    process.env.NODE_ENV === "production" ? "/audio-player" : "";

  const tracks: TrackType[] = fs
    .readdirSync(audioDirectory)
    .filter((file) => /\.(mp3|wav|ogg|m4a)$/i.test(file))
    .map((file) => ({
      name: path.parse(file).name,
      src: `${basePath}/audio/${encodeURIComponent(file)}`,
    }));

  return <AudioPlayer initialTracks={tracks} />;
}