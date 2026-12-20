import { useState } from 'react';
import { formatClock, normalizeRoomCode, roomElapsedMs } from '../lib/roomCode';
import type { AuthState } from '../auth/useAuth';
import type { RoomApi } from '../rooms/useRoom';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { SyncedPlayer } from './SyncedPlayer';

interface RoomPanelProps {
  auth: AuthState;
  room: RoomApi;
  onClose: () => void;
}

export function RoomPanel({ auth, room, onClose }: RoomPanelProps) {
  const [joinCode, setJoinCode] = useState('');
  const [copied, setCopied] = useState(false);
  const panelRef = useFocusTrap<HTMLElement>(true, onClose);

  const user = auth.user;
  const inRoom = room.status === 'in-room' && Boolean(room.code);
  const queue = Object.entries(room.room?.queue ?? {});

  const copyCode = async () => {
    if (!room.code) return;
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={panelRef}
      className="room-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
    >
      <div className="room-head">
        <div>
          <h2 className="room-title" id="room-title">
            Play together
          </h2>
          <p className="room-sub">
            {inRoom
              ? `Room ${room.code} · ${room.members.length} ${room.members.length === 1 ? 'listener' : 'listeners'}`
              : 'Create a room or join with a code.'}
          </p>
        </div>
        <button type="button" className="room-close" onClick={onClose} aria-label="Close play together">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {!room.error && auth.error && <p className="room-error">{auth.error}</p>}
      {room.error && <p className="room-error">{room.error}</p>}

      {!auth.configured && (
        <p className="room-note">
          Sign-in is not set up. Add the Firebase settings from <code>docs/PLAY-TOGETHER.md</code> to
          turn this on.
        </p>
      )}

      {auth.configured && !user && (
        <div className="room-auth">
          <p className="room-note">
            {auth.desktop
              ? 'Continue as a guest to create or join a room in the desktop app.'
              : 'Sign in with Google, or continue as a guest, to listen together.'}
          </p>
          {!auth.desktop && (
            <button
              type="button"
              className="room-primary"
              onClick={() => void auth.signIn()}
              disabled={auth.loading}
              style={{ touchAction: 'manipulation' }}
            >
              Sign in with Google
            </button>
          )}
          <button
            type="button"
            className={auth.desktop ? 'room-primary' : 'room-secondary'}
            onClick={() => void auth.signInAsGuest()}
            disabled={auth.loading}
            style={{ touchAction: 'manipulation' }}
          >
            Continue as guest
          </button>
        </div>
      )}

      {user && !inRoom && (
        <div className="room-actions">
          <button
            type="button"
            className="room-primary"
            onClick={() => void room.createRoom(user)}
            disabled={room.status === 'joining'}
            style={{ touchAction: 'manipulation' }}
          >
            Create room
          </button>
          <form
            className="room-join"
            onSubmit={(event) => {
              event.preventDefault();
              if (joinCode) void room.joinRoom(joinCode, user);
            }}
          >
            <input
              className="room-input"
              value={joinCode}
              onChange={(event) => setJoinCode(normalizeRoomCode(event.target.value))}
              placeholder="Room code"
              aria-label="Room code"
              maxLength={6}
              autoCapitalize="characters"
            />
            <button type="submit" className="room-secondary" style={{ touchAction: 'manipulation' }}>
              Join
            </button>
          </form>
        </div>
      )}

      {inRoom && (
        <div className="room-live">
          <div className="room-code-row">
            <span className="room-code">{room.code}</span>
            <button
              type="button"
              className="room-secondary"
              onClick={() => void copyCode()}
              style={{ touchAction: 'manipulation' }}
            >
              {copied ? 'Copied' : 'Copy code'}
            </button>
            <button
              type="button"
              className="room-secondary"
              onClick={() => void room.leaveRoom()}
              style={{ touchAction: 'manipulation' }}
            >
              Leave
            </button>
          </div>

          <p className="room-members">
            {room.members.map((member) => member.name).join(', ') || 'Nobody here yet'}
          </p>

          {room.room?.current ? (
            <>
              <SyncedPlayer
                room={room.room}
                now={room.serverNow}
                onPause={() => void room.pause()}
                onResume={() => void room.resume()}
                onEnded={() => {
                  if (room.room?.loop) void room.restart();
                  else void room.next();
                }}
              />
              <div className="room-now">
                <div>
                  <p className="room-now-title">{room.room.current.title}</p>
                  <p className="room-now-artist">{room.room.current.artist}</p>
                </div>
                <span className="room-clock">
                  {formatClock(roomElapsedMs(room.room, room.serverNow()))}
                </span>
              </div>
              <div className="room-controls">
                <button
                  type="button"
                  className="room-primary"
                  onClick={() => (room.room?.paused ? void room.resume() : void room.pause())}
                  style={{ touchAction: 'manipulation' }}
                >
                  {room.room.paused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  className="room-secondary"
                  onClick={() => void room.next()}
                  style={{ touchAction: 'manipulation' }}
                >
                  Next
                </button>
                <button
                  type="button"
                  className={`room-secondary ${room.room?.loop ? 'room-toggle-active' : ''}`}
                  onClick={() => void room.toggleLoop()}
                  style={{ touchAction: 'manipulation' }}
                >
                  {room.room?.loop ? 'Loop On' : 'Loop'}
                </button>
              </div>
            </>
          ) : (
            <p className="room-note">
              Nothing is playing. Add a track from the catalog, then press Play in the queue.
            </p>
          )}

          <div className="room-queue-head">
            <h3 className="room-queue-title">Shared queue</h3>
            <span className="room-queue-count">{queue.length}</span>
          </div>
          {queue.length === 0 ? (
            <p className="room-note">The queue is empty. Click any track to add it.</p>
          ) : (
            <ul className="room-queue">
              {queue.map(([key, item]) => (
                <li key={key} className="room-queue-item">
                  <div className="room-queue-meta">
                    <p className="room-queue-name">{item.title}</p>
                    <p className="room-queue-by">
                      {item.artist} · added by {item.addedByName}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="room-secondary"
                    onClick={() => void room.playItem(key, item)}
                    style={{ touchAction: 'manipulation' }}
                  >
                    Play
                  </button>
                  <button
                    type="button"
                    className="room-icon"
                    onClick={() => void room.removeItem(key)}
                    aria-label={`Remove ${item.title}`}
                    style={{ touchAction: 'manipulation' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
