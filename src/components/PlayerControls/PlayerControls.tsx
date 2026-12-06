import { Controls, Button } from "./PlayerControls.styles";

interface PlayerControlsProps {
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  disabled: boolean;
}

export default function PlayerControls({
  onPlay,
  onPause,
  onStop,
  disabled,
}: PlayerControlsProps) {
  return (
    <Controls>
      <Button onClick={onPlay} disabled={disabled}>
        ▶ Play
      </Button>

      <Button onClick={onPause} disabled={disabled}>
        Ⅱ Pause
      </Button>

      <Button onClick={onStop} disabled={disabled}>
        ■ Stop
      </Button>
    </Controls>
  );
}