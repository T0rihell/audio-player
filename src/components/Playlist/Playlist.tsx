import { TrackType } from "@/types/TrackType";
import {
  List,
  ListTitle,
  Track,
} from "./Playlist.styles";

interface PlaylistProps {
  tracks: TrackType[];
  currentTrack: TrackType | null;
  onSelect: (track: TrackType) => void;
}

export default function Playlist({
  tracks,
  currentTrack,
  onSelect,
}: PlaylistProps) {
  return (
    <List>
      <ListTitle>Плейлист</ListTitle>

      {tracks.length === 0 && (
        <p>Плейлист порожній</p>
      )}

      {tracks.map((track, index) => (
        <Track
          key={index}
          $active={track === currentTrack}
          onClick={() => onSelect(track)}
        >
          ♫ {track.name}
        </Track>
      ))}
    </List>
  );
}