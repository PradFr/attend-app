import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { colors } from '../theme';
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
    <View><Text style={styles.screenKicker}>YOUR UNIVERSITY ACCOUNT</Text><Text accessibilityRole="header" style={styles.screenTitle}>My profile</Text><Text style={styles.screenLead}>Your details, all in one place.</Text></View>
    <View style={[styles.profileViewCard, { marginTop: 16 }]}>
      <View style={styles.profileHeroRow}><View style={styles.profileAvatarLarge}><Text style={styles.profileAvatarLargeText}>{(profile?.fullName || auth.user.fullName).split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()}</Text></View><View style={{ flex: 1, minWidth: 0 }}><Text style={styles.profileNameDisplay}>{profile?.fullName || auth.user.fullName}</Text><View style={styles.profileRoleBadge}><Text style={styles.profileRoleBadgeText}>{auth.user.role === 'STUDENT' ? 'Student' : 'Faculty'}</Text></View></View></View><View style={styles.profileDivider} />
      {!!error && <Text accessibilityRole="alert" style={[styles.errorBannerText, { marginTop: 12 }]}>{error}</Text>}
      {Object.entries(details).map(([label, value]) => <View key={label} style={styles.profileInfoRow}>
        <Text style={styles.profileInfoLabel}>{label}</Text>
        <Text selectable style={styles.profileInfoValue}>{value ?? '—'}</Text>
      </View>)}
      <View style={styles.profileNote}><MaterialCommunityIcons name="information-outline" size={19} color={colors.primary} /><Text style={[styles.helperText, { color: colors.primary }]}>Need to update something? Your administrator manages these details.</Text></View>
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
