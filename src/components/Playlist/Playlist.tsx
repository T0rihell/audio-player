import { TrackType } from "@/types/TrackType";
import {
  List,
  ListTitle,
  Track,
  TrackRow,
  DeleteButton,
} from "./Playlist.styles";

type PlaylistProps = {
  tracks: TrackType[];
  currentTrack: TrackType | null;
  onSelect: (track: TrackType) => void;
  onDelete: (index: number) => void;
};

export default function Playlist({
  tracks,
  currentTrack,
  onSelect,
  onDelete,
}: PlaylistProps) {
  return (
    <List>
      <ListTitle>Плейлист</ListTitle>

      {tracks.length === 0 && (
        <p>Плейлист порожній</p>
      )}

      {tracks.map((track, index) => (
        <TrackRow key={index}>
          <Track
            $active={track === currentTrack}
            onClick={() => onSelect(track)}
          >
            ♫ {track.name}
          </Track>

          <DeleteButton onClick={() => onDelete(index)}>
            ×
          </DeleteButton>
        </TrackRow>
      ))}
    </List>
  );
}