import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { getMyBatches, type MobileBatch, type AuthSession, type MobileTimetableSlot } from '../lib/api';
import type { Role, Screen } from '../lib/navigation';
import { useTimetable } from '../lib/use-timetable';
import { styles } from '../styles';
import { colors } from '../theme';
import { SessionCard } from '../components/SessionCard';
import { Action, EmptyState, ShortcutCard } from '../components/ui';

export function Home({ role, auth, onNavigate, onOpenStudentQr, onOpenFacultyQr }: {
  role: Role; auth: AuthSession; onNavigate: (screen: Screen) => void;
  onOpenStudentQr: (slot: MobileTimetableSlot) => void; onOpenFacultyQr: (slot: MobileTimetableSlot) => void;
}) {
  const { slots, loading, error } = useTimetable(auth.token);
  const [batches, setBatches] = useState<MobileBatch[]>([]);
  const [batchError, setBatchError] = useState('');
  const wide = useWindowDimensions().width >= 850;
  useEffect(() => {
    let active = true;
    void getMyBatches(auth.token).then(result => { if (active) setBatches(result.batches); }).catch(() => { if (active) setBatchError('Could not load your batches.'); });
    return () => { active = false; };
  }, [auth.token]);
  const today = new Date();
  const date = today.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const day = new Date(`${date}T12:00:00+05:30`).getUTCDay();
  const todaySlots = slots.filter(slot => slot.scheduleType === 'SPECIFIC_DATE' ? slot.specificDate === date : slot.dayOfWeek === day);
  const student = role === 'student';
  return <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent} showsVerticalScrollIndicator={false}>
    <View style={styles.heroCard}>
      <View style={styles.heroTopRow}><View style={styles.heroTagPill}><MaterialCommunityIcons name="calendar-outline" size={13} color={colors.lime} /><Text style={styles.heroTagText}>YOUR CAMPUS DAY</Text></View>
        <Text style={styles.heroDateText}>{today.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric' })}</Text></View>
      <Text accessibilityRole="header" style={styles.heroTitle}>Welcome back, {auth.user.fullName.split(' ')[0]}.</Text>
      <Text style={styles.heroLead}>{student ? 'A clear view of your classes and attendance. Let’s make today count.' : 'Your classes and student check-ins, all in one place.'}</Text>
      <Pressable accessibilityRole="button" onPress={() => onNavigate('scanner')} style={({ pressed }) => [styles.heroActionPill, pressed && styles.pressedState]}>
        <MaterialCommunityIcons name="qrcode-scan" size={20} color={colors.forest} /><Text style={styles.heroActionText}>{student ? 'Scan classroom QR' : 'Scan student QR'}</Text><MaterialCommunityIcons name="arrow-right" size={18} color={colors.forest} />
      </Pressable>
    </View>
    <View style={styles.statRow}>
      <View style={styles.statCard}><View style={styles.rowBetween}><Text style={styles.statLabel}>Sessions today</Text><MaterialCommunityIcons name="calendar-blank-outline" size={19} color={colors.primary} /></View><Text style={styles.statValue}>{loading ? '—' : todaySlots.length}</Text></View>
      <View style={styles.statCard}><View style={styles.rowBetween}><Text style={styles.statLabel}>{student ? 'Marked present' : 'Mentored batches'}</Text><MaterialCommunityIcons name={student ? 'check-circle-outline' : 'account-group-outline'} size={19} color={colors.primary} /></View><Text style={styles.statValue}>{student ? loading ? '—' : todaySlots.filter(slot => slot.attendanceStatus === 'MARKED').length : batches.length}</Text></View>
    </View>
    <View style={[styles.homeColumns, wide && { flexDirection: 'row', alignItems: 'flex-start' }]}>
      <View style={styles.homeMain}>
        <View style={styles.sectionHeaderRow}><Text accessibilityRole="header" style={styles.sectionHeading}>Today's schedule</Text><Pressable accessibilityRole="button" onPress={() => onNavigate('timetable')} style={{ paddingVertical: 10 }}><Text style={styles.inlineLink}>View week  →</Text></Pressable></View>
        {loading && <ActivityIndicator color={colors.primary} style={{ padding: 24 }} />}
        {!!error && <Text accessibilityRole="alert" style={styles.errorBannerText}>{error}</Text>}
        {todaySlots.slice(0, 3).map(slot => <SessionCard key={slot.id} slot={slot} student={student} onPress={() => student ? onOpenStudentQr(slot) : onOpenFacultyQr(slot)} />)}
        {!loading && !todaySlots.length && <EmptyState icon="calendar-check-outline" title="No classes today" description="A little room to breathe. Your weekly timetable has the rest of your schedule." />}
        <Action kind="secondary" onPress={() => onNavigate('timetable')}><MaterialCommunityIcons name="calendar-week-outline" size={18} color={colors.primary} /><Text style={styles.actionSecondaryText}>Open weekly timetable</Text></Action>
        <Text accessibilityRole="header" style={[styles.sectionHeading, { marginTop: 12 }]}>{student ? 'Your batches' : 'Your mentored batches'}</Text>
        {!!batchError && <Text accessibilityRole="alert" style={styles.errorBannerText}>{batchError}</Text>}
        {batches.map(batch => <View key={batch.id} style={styles.batchRow}><View style={styles.brandMark}><MaterialCommunityIcons name="account-group-outline" size={21} color={colors.primary} /></View><View style={{ flex: 1, minWidth: 0 }}><Text style={styles.batchName}>{batch.name}</Text>{!!batch.description && <Text style={styles.batchDescription}>{batch.description}</Text>}</View></View>)}
        {!batches.length && !batchError && <Text style={styles.screenLead}>Your assigned batches will appear here.</Text>}
      </View>
      <View style={[styles.homeAside, wide && { width: 280 }]}>
        <View style={styles.sectionHeaderRow}><Text accessibilityRole="header" style={styles.sectionHeading}>Quick access</Text></View>
        <View style={styles.shortcutGrid}>
          <ShortcutCard icon="calendar-week-outline" title="Weekly timetable" subtitle="See what’s coming up" color={colors.primary} onPress={() => onNavigate('timetable')} />
          <ShortcutCard icon="qrcode-scan" title="Scan QR" subtitle={student ? 'Check in to your classroom' : 'Check in a student'} color={colors.secondary} onPress={() => onNavigate('scanner')} />
          <ShortcutCard icon="account-outline" title="My profile" subtitle="Your university account" color={colors.primary} onPress={() => onNavigate('profile')} />
        </View>
      </View>
    </View>
  </ScrollView>;
}
