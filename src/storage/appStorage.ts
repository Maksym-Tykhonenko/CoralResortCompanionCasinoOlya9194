import AsyncStorage from '@react-native-async-storage/async-storage';

export type TravelChecklistState = Record<string, boolean>;

const keys = {
  onboarding: 'coral:onboarding-complete',
  savedEvents: 'coral:saved-events',
  travelChecklist: 'coral:travel-checklist',
  meetingPoint: 'coral:meeting-point',
};

async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function setJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function getOnboardingComplete(): Promise<boolean> {
  return getJSON<boolean>(keys.onboarding, false);
}

export async function setOnboardingComplete(value: boolean): Promise<void> {
  await setJSON(keys.onboarding, value);
}

export async function getSavedEvents(): Promise<string[]> {
  return getJSON<string[]>(keys.savedEvents, []);
}

export async function setSavedEvents(ids: string[]): Promise<void> {
  await setJSON(keys.savedEvents, ids);
}

export async function getTravelChecklist(): Promise<TravelChecklistState> {
  return getJSON<TravelChecklistState>(keys.travelChecklist, {});
}

export async function setTravelChecklist(value: TravelChecklistState): Promise<void> {
  await setJSON(keys.travelChecklist, value);
}

export async function getMeetingPoint(): Promise<string | null> {
  return getJSON<string | null>(keys.meetingPoint, null);
}

export async function setMeetingPoint(value: string): Promise<void> {
  await setJSON(keys.meetingPoint, value);
}

export async function clearMeetingPoint(): Promise<void> {
  await AsyncStorage.removeItem(keys.meetingPoint);
}
