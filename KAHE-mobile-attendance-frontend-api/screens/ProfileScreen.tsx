import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { getMyProfile, type AuthSession, type UserProfile } from '../lib/api';
import type { Role } from '../lib/navigation';
import { iconName } from '../theme';
import { styles } from '../styles';
import { Action, Back } from '../components/ui';

export function ProfileScreen({
  auth,
  role,
  onBack,
  onSignOut,
}: {
  auth: AuthSession;
  role: Role;
  onBack: () => void;
  onSignOut?: () => void | Promise<void>;
}) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState('');
  const [signingOut, setSigningOut] = useState(false);
  useEffect(() => {
    let active = true;
    void getMyProfile(auth.token)
      .then(result => { if (active) setProfile(result.user); })
      .catch(() => { if (active) setError('Could not load profile. Your sign-in is still saved.'); });
    return () => { active = false; };
  }, [auth.token]);

  const canSignOut = Platform.OS === 'web' && role === 'faculty' && Boolean(onSignOut);

  const handleSignOut = async () => {
    if (!onSignOut || signingOut) return;
    setSigningOut(true);
    try {
      await onSignOut();
    } finally {
      setSigningOut(false);
    }
  };

  const details = {
    Email: profile?.email,
    'Register number': profile?.enrollmentId,
    Department: profile?.departmentCode,
    Year: profile?.yearOfStudy,
    Phone: profile?.phoneNumber,
  };
  return <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
    <Back onPress={onBack} />
    <Text style={styles.screenTitle}>Settings</Text>
    <View style={[styles.profileViewCard, { marginTop: 16 }]}>
      <Text style={styles.profileNameDisplay}>{profile?.fullName || auth.user.fullName}</Text>
      {!!error && <Text accessibilityRole="alert" style={[styles.errorBannerText, { marginTop: 12 }]}>{error}</Text>}
      {Object.entries(details).map(([label, value]) => <View key={label} style={styles.profileInfoRow}>
        <Text style={styles.profileInfoLabel}>{label}</Text>
        <Text selectable style={styles.profileInfoValue}>{value ?? '—'}</Text>
      </View>)}
      <Text style={[styles.screenLead, { marginTop: 16 }]}>Your administrator manages these details.</Text>
      {canSignOut && (
        <View style={{ marginTop: 16 }}>
          <Action kind="danger" disabled={signingOut} onPress={() => { void handleSignOut(); }}>
            <MaterialCommunityIcons name={iconName('logout')} size={18} color="#FFFFFF" />
            <Text style={styles.actionPrimaryText}>{signingOut ? 'Signing out...' : 'Sign out'}</Text>
          </Action>
        </View>
      )}
    </View>
  </ScrollView>;
}
