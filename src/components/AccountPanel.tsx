import { useEffect, useState } from 'react';
import type { AuthState } from '../auth/useAuth';
import type { ProfileApi } from '../account/useProfile';
import {
  normalizeBio,
  normalizeDisplayName,
  normalizeUsername,
  validateProfile,
  type ProfileErrors,
  type UserProfile,
} from '../account/profile';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface AccountPanelProps {
  auth: AuthState;
  profileApi: ProfileApi;
  onClose: () => void;
}

export function AccountPanel({ auth, profileApi, onClose }: AccountPanelProps) {
  const { profile } = profileApi;
  const panelRef = useFocusTrap<HTMLElement>(true, onClose);
  const [draft, setDraft] = useState<UserProfile>(
    profile ?? { displayName: '', username: '', bio: '', avatarHue: 0 },
  );
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [status, setStatus] = useState<string | null>(null);

  // Sync once the profile arrives from Firebase/local storage.
  useEffect(() => {
    if (profile) setDraft(profile);
  }, [profile]);

  const initial = (draft.displayName || '?').trim().charAt(0).toUpperCase();
  const dirty =
    !profile ||
    draft.displayName !== profile.displayName ||
    draft.username !== profile.username ||
    draft.bio !== profile.bio ||
    draft.avatarHue !== profile.avatarHue;

  const updateDraft = (patch: Partial<UserProfile>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setStatus(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus(null);
    const { profile: clean, errors: validationErrors } = validateProfile(draft, profile?.username);
    setErrors(validationErrors);
    if (!clean) return;
    const ok = await profileApi.saveProfile(clean);
    if (ok) {
      setDraft(clean);
      setStatus('Profile saved.');
    }
  };

  return (
    <section
      ref={panelRef}
      className="account-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-title"
    >
      <div className="room-head">
        <div className="account-head-id">
          <span
            className="avatar avatar-lg"
            aria-hidden="true"
            style={{ background: `hsl(${draft.avatarHue} 62% 42%)` }}
          >
            {initial}
          </span>
          <div>
            <h2 className="room-title" id="account-title">
              Account settings
            </h2>
            <p className="room-sub">{auth.user?.email ?? 'Signed in'}</p>
          </div>
        </div>
        <button type="button" className="room-close" onClick={onClose} aria-label="Close account settings">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {(profileApi.error || errors.displayName) && (
        <p className="room-error" role="alert">
          {errors.displayName || profileApi.error}
        </p>
      )}

      <form className="account-form" onSubmit={(event) => void handleSubmit(event)} noValidate>
        <label className="form-field">
          <span className="form-label">Display name</span>
          <input
            className="form-input"
            value={draft.displayName}
            onChange={(event) => updateDraft({ displayName: normalizeDisplayName(event.target.value) })}
            maxLength={40}
            autoComplete="nickname"
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'display-name-error' : undefined}
            data-autofocus
            required
          />
          {errors.displayName && (
            <span className="form-error" id="display-name-error" role="alert">
              {errors.displayName}
            </span>
          )}
        </label>

        <label className="form-field">
          <span className="form-label">Username</span>
          <span className="input-prefix-wrap">
            <span className="input-prefix" aria-hidden="true">@</span>
            <input
              className="form-input input-with-prefix"
              value={draft.username}
              onChange={(event) => updateDraft({ username: normalizeUsername(event.target.value) })}
              maxLength={20}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={Boolean(errors.username)}
              aria-describedby="username-help"
              required
            />
          </span>
          <span className="form-help" id="username-help">
            3–20 characters: lowercase letters, numbers, underscores.
          </span>
          {errors.username && (
            <span className="form-error" role="alert">
              {errors.username}
            </span>
          )}
        </label>

        <label className="form-field">
          <span className="form-label">
            Bio <span className="form-optional">optional</span>
          </span>
          <textarea
            className="form-input form-textarea"
            value={draft.bio}
            onChange={(event) => updateDraft({ bio: normalizeBio(event.target.value) })}
            maxLength={120}
            rows={2}
            aria-invalid={Boolean(errors.bio)}
            placeholder="What kind of edits are you into?"
          />
          <span className="form-help">{draft.bio.length}/120</span>
          {errors.bio && (
            <span className="form-error" role="alert">
              {errors.bio}
            </span>
          )}
        </label>

        <label className="form-field">
          <span className="form-label">Avatar color</span>
          <input
            className="form-range"
            type="range"
            min={0}
            max={360}
            step={1}
            value={draft.avatarHue}
            onChange={(event) => updateDraft({ avatarHue: Number(event.target.value) })}
            aria-label="Avatar color hue"
          />
        </label>

        <div className="account-actions">
          <button type="submit" className="room-primary" disabled={profileApi.saving || !dirty}>
            {profileApi.saving ? 'Saving…' : 'Save changes'}
          </button>
          <button
            type="button"
            className="room-secondary"
            onClick={() => {
              void auth.signOut();
              onClose();
            }}
          >
            Sign out
          </button>
        </div>
        {status && (
          <p className="form-success" role="status">
            {status}
          </p>
        )}
      </form>
    </section>
  );
}
