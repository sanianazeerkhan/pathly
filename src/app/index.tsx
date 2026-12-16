import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { loadProfile, type Profile } from '@/lib/profile';

// Placeholder "Today" screen. Real daily tasks arrive with US-08.
export default function TodayScreen() {
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);

  useEffect(() => {
    loadProfile().then(setProfile);
  }, []);

  if (profile === undefined) return <ActivityIndicator style={styles.center} />;
  if (profile === null) return <Redirect href="/onboarding" />;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Your goal</Text>
      <Text style={styles.title}>{profile.goal}</Text>
      <Text style={styles.reason}>{profile.goalReason}</Text>
      <Text style={styles.body}>Daily tasks come next.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  label: { fontSize: 14, opacity: 0.6, marginBottom: 4 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 12 },
  reason: { fontSize: 16, marginBottom: 24 },
  body: { fontSize: 14, opacity: 0.6 },
});
