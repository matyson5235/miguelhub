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
  const [expanded, setExpanded] = useState(false);
  const panelRef = useFocusTrap<HTMLElement>(true, onClose);

  const user = auth.user;
  const inRoom = room.status === 'in-room' && Boolean(room.code);
  const current = room.room?.current ?? null;
  const queue = Object.entries(room.room?.queue ?? {});
  const listenerCount = room.members.length;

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
      className={`room-panel ${inRoom ? 'room-dock' : 'room-lobby'}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
    >
      <div className="room-head">
        <div className="room-heading">
          <h2 className="room-title" id="room-title">
            Play together
          </h2>
          <p className="room-sub">
            {inRoom
              ? `Room ${room.code} · ${listenerCount} ${listenerCount === 1 ? 'listener' : 'listeners'}`
              : 'Create a room or join with a code.'}
          </p>
        </div>
        <button
          type="button"
          className="player-icon-btn room-close-btn"
          onClick={onClose}
          aria-label="Close play together"
        >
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
            {auth.pending
              ? 'Finish signing in with Google in your browser. You can reopen the page if you closed it.'
              : auth.desktop
                ? 'Sign in with Google in your browser, or continue as a guest, to listen together.'
                : 'Sign in with Google, or continue as a guest, to listen together.'}
          </p>
          <button
            type="button"
            className="room-primary"
            onClick={() => void auth.signIn()}
            disabled={auth.loading}
            style={{ touchAction: 'manipulation' }}
          >
            {auth.pending ? 'Reopen Google sign-in' : 'Sign in with Google'}
          </button>
          <button
            type="button"
            className="room-secondary"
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
          <div className="room-bar">
            {current ? (
              <img
                className="player-dock-art"
                src={`https://i.ytimg.com/vi/${current.youtubeId}/default.jpg`}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            ) : (
              <span className="player-dock-art room-art-fallback" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </span>
            )}
            <div className="player-dock-meta">
              <p className="player-dock-title">{current ? current.title : 'Nothing playing'}</p>
              <p className="player-dock-artist">
                {current
                  ? `${current.artist} · ${formatClock(roomElapsedMs(room.room, room.serverNow()))}`
                  : 'Click any track to start the room'}
              </p>
            </div>
            <div className="player-dock-controls" role="group" aria-label="Room playback controls">
              <button
                type="button"
                className="player-icon-btn"
                onClick={() => void copyCode()}
                aria-label={copied ? 'Room code copied' : 'Copy room code'}
                title={copied ? 'Copied' : 'Copy room code'}
              >
                {copied ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className={`player-icon-btn room-loop-btn ${room.room?.loop ? 'room-toggle-active' : ''}`}
                onClick={() => void room.toggleLoop()}
                aria-label={room.room?.loop ? 'Turn loop off' : 'Turn loop on'}
                aria-pressed={Boolean(room.room?.loop)}
                title={room.room?.loop ? 'Loop on' : 'Loop'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="17 2 21 6 17 10" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 22 3 18 7 14" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              </button>
              <button
                type="button"
                className="player-icon-btn player-play-btn"
                onClick={() => (room.room?.paused ? void room.resume() : void room.pause())}
                disabled={!current}
                aria-label={room.room?.paused ? 'Resume' : 'Pause'}
                title={room.room?.paused ? 'Resume' : 'Pause'}
              >
                {room.room?.paused ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" />
                    <rect x="14" y="5" width="4" height="14" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className="player-icon-btn"
                onClick={() => void room.next()}
                aria-label="Next track"
                title="Next"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5,5 15,12 5,19" />
                  <rect x="17" y="5" width="2" height="14" />
                </svg>
              </button>
              <button
                type="button"
                className="player-icon-btn player-expand-btn"
                onClick={() => setExpanded((open) => !open)}
                aria-label={expanded ? 'Hide video and queue' : 'Show video and queue'}
                aria-expanded={expanded}
                title={expanded ? 'Hide video and queue' : 'Show video and queue'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {expanded ? (
                    <polyline points="6 9 12 15 18 9" />
                  ) : (
                    <polyline points="6 15 12 9 18 15" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          <div
            className="room-player-wrap"
            data-expanded={expanded ? 'true' : 'false'}
            aria-hidden={!expanded}
          >
            {current ? (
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
            ) : expanded ? (
              <p className="room-note">
                Nothing is playing. Add a track from the catalog to start the room.
              </p>
            ) : null}
          </div>

          {expanded && (
            <div className="room-expanded">
              <div className="room-details">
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
                        <img
                          className="room-queue-art"
                          src={`https://i.ytimg.com/vi/${item.youtubeId}/default.jpg`}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="room-queue-meta">
                          <p className="room-queue-name">{item.title}</p>
                          <p className="room-queue-by">
                            {item.artist} · added by {item.addedByName}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="player-icon-btn room-item-btn"
                          onClick={() => void room.playItem(key, item)}
                          aria-label={`Play ${item.title}`}
                          title="Play now"
                          style={{ touchAction: 'manipulation' }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="player-icon-btn room-item-btn"
                          onClick={() => void room.removeItem(key)}
                          aria-label={`Remove ${item.title}`}
                          title="Remove from queue"
                          style={{ touchAction: 'manipulation' }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
