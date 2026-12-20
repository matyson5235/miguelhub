export interface UserProfile {
  displayName: string;
  username: string;
  bio: string;
  avatarHue: number;
}

export type ProfileErrors = Partial<Record<'displayName' | 'username' | 'bio' | 'avatarHue', string>>;

export function normalizeUsername(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 20);
}

export function normalizeDisplayName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, 40);
}

export function normalizeBio(raw: string): string {
  return raw.trim().slice(0, 120);
}

export function normalizeHue(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  return Math.min(360, Math.max(0, Math.round(raw)));
}

function hashHue(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (Math.imul(hash, 31) + value.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

export function defaultProfileForUser(user: {
  uid: string;
  displayName?: string | null;
  email?: string | null;
}): UserProfile {
  const emailPrefix = (user.email ?? '').split('@')[0] ?? '';
  const fallbackName = emailPrefix || 'Listener';
  const displayName = normalizeDisplayName(user.displayName || fallbackName) || 'Listener';
  let username = normalizeUsername(emailPrefix || user.uid.slice(0, 12));
  if (username.length < 3) username = normalizeUsername(`user_${user.uid}`);
  if (username.length < 3) username = 'listener';
  return {
    displayName,
    username,
    bio: '',
    avatarHue: hashHue(user.uid),
  };
}

export function validateProfile(
  draft: UserProfile,
  currentUsername?: string,
): { profile?: UserProfile; errors: ProfileErrors } {
  const errors: ProfileErrors = {};
  const displayName = normalizeDisplayName(draft.displayName);
  const username = normalizeUsername(draft.username);
  const bio = normalizeBio(draft.bio);
  const avatarHue = normalizeHue(draft.avatarHue);

  if (displayName.length < 2) {
    errors.displayName = 'Display name must be at least 2 characters.';
  } else if (displayName.length > 40) {
    errors.displayName = 'Display name must be 40 characters or fewer.';
  }

  if (!/^[a-z0-9_]{3,20}$/.test(username)) {
    errors.username = 'Username must be 3–20 characters: lowercase letters, numbers, underscores.';
  } else if (/^_|_$/.test(username)) {
    errors.username = 'Username cannot start or end with an underscore.';
  } else if (currentUsername && username === currentUsername && !draft.username) {
    errors.username = 'Enter a username.';
  }

  if (draft.bio.length > 120) {
    errors.bio = 'Bio must be 120 characters or fewer.';
  }

  if (errors.displayName || errors.username || errors.bio) {
    return { errors };
  }
  return { profile: { displayName, username, bio, avatarHue }, errors };
}
