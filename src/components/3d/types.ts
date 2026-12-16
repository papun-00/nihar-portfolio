export interface InteractivePropCallbacks {
  onOpenCloud: () => void;
  onOpenQuantum: () => void;
  onOpenTerminal: () => void;
  onOpenOdisha: (kind: "konark" | "pattachitra") => void;
  onToggleRadio: () => void;
  onOpenBeyond: () => void;
  radioPlaying: boolean;
  reducedMotion: boolean;
}
