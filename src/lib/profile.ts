import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'pathly.profile.v1';

// v1 intake: only what the first roadmap needs (see README "Open decisions").
export type Profile = {
  email: string;
  name: string;
  currentRole: string;
  goal: string;
  goalReason: string; // user's own words, min 10 chars (US-03)
  createdAt: string;
};

export async function loadProfile(): Promise<Profile | null> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Profile) : null;
}

export async function saveProfile(profile: Profile): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(profile));
}

export function validateProfile(input: Omit<Profile, 'createdAt'>): string | null {
  if (!/^\S+@\S+\.\S+$/.test(input.email.trim())) return 'Enter a valid email.';
  if (!input.name.trim()) return 'Enter your name.';
  if (!input.currentRole.trim()) return 'Enter your current role.';
  if (!input.goal.trim()) return 'Enter the goal you want to reach.';
  if (input.goalReason.trim().length < 10) return 'Your reason needs at least 10 characters.';
  return null;
}
