import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, Text, View } from 'react-native';
import type { MobileTimetableSlot, SessionContext } from '../lib/api';
import { colors, formatAmPm } from '../theme';
import { styles } from '../styles';

export const sessionName = (slot: MobileTimetableSlot) => slot.courseName || 'Class session';
export const statusLabel = (status?: SessionContext['attendanceStatus']) => status === 'MARKED' ? 'Marked present' : status === 'PENDING' ? 'Pending approval' : status === 'NOT_MARKED' ? 'Not marked' : 'Checking attendance...';

export function AttendanceBadge({ status }: { status?: SessionContext['attendanceStatus'] }) {
  const marked = status === 'MARKED', pending = status === 'PENDING';
  const color = marked ? colors.primary : pending ? colors.amber : colors.textMuted;
  return <View accessibilityLiveRegion="polite" style={[styles.attendancePill, { backgroundColor: marked ? colors.primarySoft : pending ? colors.amberSoft : colors.cardSubtle }]}>
    <MaterialCommunityIcons name={marked ? 'check-circle-outline' : pending ? 'clock-outline' : 'circle-outline'} size={14} color={color} />
    <Text style={[styles.attendancePillText, { color }]}>{statusLabel(status)}</Text>
  </View>;
}

export function SessionCard({ slot, student, onPress }: { slot: MobileTimetableSlot; student: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={`${sessionName(slot)}, ${formatAmPm(slot.startTime)} to ${formatAmPm(slot.endTime)}${student ? ', ' + statusLabel(slot.attendanceStatus) : ', Show QR'}`}
    onPress={onPress} style={({ pressed }) => [styles.timetableCard, pressed && styles.pressedState]}>
    <View style={styles.sessionTimeRow}><MaterialCommunityIcons name="clock-outline" size={15} color={colors.textMuted} /><Text style={styles.sessionTimeText}>{formatAmPm(slot.startTime)} – {formatAmPm(slot.endTime)}</Text></View>
    <Text style={styles.timetableCardTitle}>{sessionName(slot)}</Text>
    <View style={styles.sessionFooter}>
      {student ? <AttendanceBadge status={slot.attendanceStatus} /> : <View style={styles.sessionTimeRow}><MaterialCommunityIcons name="qrcode" size={17} color={colors.primary} /><Text style={styles.inlineLink}>Show QR</Text></View>}
      <MaterialCommunityIcons name="arrow-top-right" size={20} color={colors.textSubtle} />
    </View>
  </Pressable>;
}
