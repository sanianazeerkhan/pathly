import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { saveProfile, validateProfile } from '@/lib/profile';

// Onboarding (US-01 partial, US-02, US-03). Email verification and the
// full intake are deferred: see README "Open decisions".
export default function OnboardingScreen() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [goal, setGoal] = useState('');
  const [goalReason, setGoalReason] = useState('');
  const [saving, setSaving] = useState(false);

  async function onSubmit() {
    const input = { email, name, currentRole, goal, goalReason };
    const error = validateProfile(input);
    if (error) {
      Alert.alert('Check your answers', error);
      return;
    }
    setSaving(true);
    await saveProfile({ ...input, email: email.trim(), createdAt: new Date().toISOString() });
    router.replace('/');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Set your goal</Text>

      <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Field label="Name" value={name} onChangeText={setName} />
      <Field label="Current role" value={currentRole} onChangeText={setCurrentRole} />
      <Field label="The goal you want to reach" value={goal} onChangeText={setGoal} />
      <Field
        label="Why it matters to you (in your own words)"
        value={goalReason}
        onChangeText={setGoalReason}
        multiline
      />

      <Pressable style={[styles.button, saving && styles.disabled]} onPress={onSubmit} disabled={saving}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
      <View style={styles.spacer} />
      <StatusBar style="auto" />
    </ScrollView>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'email-address';
  multiline?: boolean;
};

function Field({ label, value, onChangeText, keyboardType = 'default', multiline = false }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
        multiline={multiline}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64 },
  heading: { fontSize: 26, fontWeight: '700', marginBottom: 24 },
  field: { marginBottom: 16 },
  label: { fontSize: 14, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, fontSize: 16 },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  button: { backgroundColor: '#1f4fd1', borderRadius: 8, padding: 14, alignItems: 'center' },
  disabled: { opacity: 0.5 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  spacer: { height: 24 },
});
