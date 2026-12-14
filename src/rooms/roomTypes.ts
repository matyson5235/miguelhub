export interface RoomItem {
  trackId: string;
  title: string;
  artist: string;
  youtubeId: string;
  addedBy: string;
  addedByName: string;
  addedAt: number;
}

export interface RoomMember {
  name: string;
  joinedAt: number;
}

export interface RoomState {
  hostUid: string;
  hostName: string;
  createdAt: number;
  current: RoomItem | null;
  /** Server timestamp of the moment the current track started. */
  startedAt: number | null;
  /** Milliseconds already played inside the current track when it started. */
  startElapsed: number;
  paused: boolean;
  /** Milliseconds into the track at the moment of the pause. */
  pausedElapsed: number;
  /** Whether the current track or queue should loop. */
  loop?: boolean;
  queue?: Record<string, RoomItem> | null;
  members?: Record<string, RoomMember> | null;
}
