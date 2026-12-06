"use client";

import { useState, useRef, useEffect, ChangeEvent } from "react";
import { TrackType } from "@/types/TrackType";
import PlayerControls from "@/components/PlayerControls/PlayerControls";
import Playlist from "@/components/Playlist/Playlist";

import {
  Container,
  Player,
  Title,
  MusicIcon,
  Input,
  AddButton,
  FileInput,
  CurrentTrack,
  Message,
  Progress,
  ProgressRange,
  TimeRow,
} from "./AudioPlayer.styles";

type AudioPlayerProps = {
  initialTracks: TrackType[];
};

export default function AudioPlayer({
  initialTracks,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileUrls = useRef<string[]>([]);

  const [path, setPath] = useState("");
  const [tracks, setTracks] = useState<TrackType[]>(initialTracks);
  const [currentTrack, setCurrentTrack] =
    useState<TrackType | null>(null);

  const [message, setMessage] = useState("");

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    return () => {
      fileUrls.current.forEach((url) =>
        URL.revokeObjectURL(url)
      );
    };
  }, []);

  function addTracks(newTracks: TrackType[]) {
    if (newTracks.length === 0) return;

    setTracks((previous) => [...previous, ...newTracks]);

    if (!currentTrack) {
      setCurrentTrack(newTracks[0]);
    }
  }

  function addByPath() {
  if (!path.trim()) return;

  const source = path.trim();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const track: TrackType = {
    name: source.split("/").pop() || "Аудіозапис",
    src: source.startsWith("/audio/")
      ? basePath + source
      : source,
  };

  addTracks([track]);
  setPath("");
}

  function handleFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);

    const newTracks = files.map((file) => {
      const url = URL.createObjectURL(file);
      fileUrls.current.push(url);

      return {
        name: file.name,
        src: url,
      };
    });

    addTracks(newTracks);
    e.target.value = "";
  }

  function selectTrack(track: TrackType) {
    if (track === currentTrack) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setCurrentTime(0);

    if (track.src !== currentTrack?.src) {
      setDuration(0);
    }

    setCurrentTrack(track);
    setMessage("");
  }

  function play() {
    audioRef.current?.play().catch(() => {
      setMessage("Не вдалося відтворити аудіофайл");
    });
  }

  function pause() {
    audioRef.current?.pause();
  }

  function stop() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
    }
  }

  function changeTime(e: ChangeEvent<HTMLInputElement>) {
    const time = Number(e.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }

  function formatTime(time: number) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  const deleteTrack = (index: number) => {
  if (tracks[index] === currentTrack) {
    audioRef.current?.pause();
    setCurrentTrack(null);
    setCurrentTime(0);
    setDuration(0);
  }

  setTracks((prev) => prev.filter((_, i) => i !== index));
};

  return (
    <Container>
      <Player>
        <MusicIcon>♫</MusicIcon>
        <Title>Аудіоплеєр</Title>

        <Input
          type="text"
          aria-label="Шлях до аудіофайлу"
          placeholder="/audio/music.mp3"
          value={path}
          onChange={(e) => setPath(e.target.value)}
        />

        <AddButton onClick={addByPath}>
          Додати пісню
        </AddButton>

        <FileInput
          type="file"
          aria-label="Вибрати аудіофайли"
          accept="audio/*"
          multiple
          onChange={handleFiles}
        />

        <CurrentTrack>
          {currentTrack
            ? currentTrack.name
            : "Оберіть пісню"}
        </CurrentTrack>

        <audio
          ref={audioRef}
          src={currentTrack?.src}
          onTimeUpdate={(e) =>
            setCurrentTime(e.currentTarget.currentTime)
          }
          onLoadedMetadata={(e) => {
            const length = e.currentTarget.duration;
            setDuration(Number.isFinite(length) ? length : 0);
            setMessage("");
          }}
          onError={() => {
            setMessage("Не вдалося завантажити аудіофайл");
            setDuration(0);
            setCurrentTime(0);
          }}
        />

        <Progress>
          <ProgressRange
            type="range"
            aria-label="Позиція відтворення"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={changeTime}
            disabled={duration === 0}
            $progress={
              duration ? (currentTime / duration) * 100 : 0
            }
          />

          <TimeRow>
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </TimeRow>
        </Progress>

        <PlayerControls
          onPlay={play}
          onPause={pause}
          onStop={stop}
          disabled={!currentTrack}
        />

        {message && <Message>{message}</Message>}

        <Playlist
          tracks={tracks}
          currentTrack={currentTrack}
          onSelect={selectTrack}
          onDelete={deleteTrack}
        />
      </Player>
    </Container>
  );
}