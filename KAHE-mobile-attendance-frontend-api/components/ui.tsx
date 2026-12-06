import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTabs, type Role, type Screen } from "../lib/navigation";
import { colors, iconName } from "../theme";
import { styles } from "../styles";

export function ModalViewport({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return <Modal visible transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.overlay }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardDismissMode="none" keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>{children}</ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  </Modal>;
}

export function ConfirmModal({
  visible,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDestructive = false,
  onConfirm,
  onCancel
}: {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!visible) return null;

  return (
    <ModalViewport onClose={onCancel}>
        <View style={styles.confirmCard}>
          <View
            style={[
              styles.confirmIconBubble,
              { backgroundColor: isDestructive ? colors.dangerSoft : colors.primarySoft }
            ]}
          >
            <MaterialCommunityIcons
              name={iconName(isDestructive ? "alert-circle-outline" : "help-circle-outline")}
              size={28}
              color={isDestructive ? colors.danger : colors.primary}
            />
          </View>
          <Text style={styles.confirmTitle}>{title}</Text>
          <Text style={styles.confirmMessage}>{message}</Text>
          <View style={styles.confirmActionsRow}>
            <Pressable
              accessibilityRole="button"
              onPress={onCancel}
              style={({ pressed }) => [styles.confirmButtonSecondary, pressed && styles.pressedState]}
            >
              <Text style={styles.confirmButtonSecondaryText}>{cancelText}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onConfirm}
              style={({ pressed }) => [
                styles.confirmButtonPrimary,
                { backgroundColor: isDestructive ? colors.danger : colors.primary },
                pressed && styles.pressedState
              ]}
            >
              <Text style={styles.confirmButtonPrimaryText}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
    </ModalViewport>
  );
}

export function ResultModal({
  visible,
  title,
  message,
  badgeText = "VERIFIED PRESENT",
  onClose
}: {
  visible: boolean;
  title: string;
  message: string;
  badgeText?: string;
  onClose: () => void;
}) {
  if (!visible) return null;

  return (
    <ModalViewport onClose={onClose}>
        <View style={styles.resultCard}>
          <View style={styles.resultSuccessBubble}>
            <MaterialCommunityIcons name={iconName("check-circle")} size={42} color={colors.primaryLight} />
          </View>
          <View style={styles.resultBadge}>
            <Text style={styles.resultBadgeText}>{badgeText}</Text>
          </View>
          <Text style={styles.resultTitle}>{title}</Text>
          <Text style={styles.resultMessage}>{message}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [styles.resultDoneButton, pressed && styles.pressedState]}
          >
            <Text style={styles.resultDoneButtonText}>Done</Text>
          </Pressable>
        </View>
    </ModalViewport>
  );
}

export function Action({
  children,
  onPress,
  kind = "primary",
  disabled = false
}: {
  children: React.ReactNode;
  onPress: () => void;
  kind?: "primary" | "secondary" | "plain" | "danger";
  disabled?: boolean;
}) {
  const getStyle = (pressed: boolean) => {
    if (kind === "plain") return [styles.actionPlain, pressed && styles.pressedState];
    if (kind === "secondary") return [styles.actionSecondary, pressed && styles.pressedState];
    if (kind === "danger") return [styles.actionDanger, disabled && styles.actionDisabled, pressed && styles.pressedState];
    return [styles.actionPrimary, disabled && styles.actionDisabled, pressed && styles.pressedState];
  };

  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} aria-disabled={disabled} onPress={onPress} disabled={disabled} style={({ pressed }) => [...getStyle(pressed), disabled && styles.actionDisabled]}>
      {children}
    </Pressable>
  );
}

export function Back({ onPress, disabled = false }: { onPress: () => void; disabled?: boolean }) {
  return (
    <Action kind="plain" onPress={onPress} disabled={disabled}>
      <MaterialCommunityIcons name={iconName("arrow-left")} size={20} color={colors.primary} />
      <Text style={styles.backText}>Back</Text>
    </Action>
  );
}

export function Header({
  name,
  role,
  onOpenProfile,
}: {
  name: string;
  role: Role;
  onOpenProfile: () => void;
}) {
  const initials = name
    ? name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "KA";

  return (
    <View style={styles.headerBar}>
      <View style={styles.headerLeft}>
        <View style={styles.headerLogoWrap}>
          <Image source={require('../assets/university-logo.png')} resizeMode="contain" style={styles.headerLogo} accessibilityLabel="Karpagam Academy of Higher Education logo" />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text numberOfLines={1} style={styles.headerGreeting}>KAHE Attendance</Text>
          <View style={styles.headerRolePill}>
            <Text style={styles.headerRoleText}>
              {role === "faculty" ? "FACULTY PORTAL" : "STUDENT PORTAL"}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.headerRight}>
        <Pressable accessibilityRole="button" accessibilityLabel={`Open profile for ${name}`} onPress={onOpenProfile} style={({ pressed }) => [styles.avatarBubble, pressed && styles.pressedState]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </Pressable>

      </View>
    </View>
  );
}

export function Dock({
  role,
  screen,
  onNavigate
}: {
  role: Role;
  screen: Screen;
  onNavigate: (screen: Screen) => void;
}) {
  return (
    <View style={styles.dockContainer}>
      <View accessibilityRole="tablist" style={styles.dockPill}>
        {getTabs(role).map((tab) => {
          const active = screen === tab.screen;
          return (
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              aria-selected={active}
              accessibilityLabel={tab.label}
              key={tab.screen}
              onPress={() => onNavigate(tab.screen)}
              style={({ pressed }) => [styles.dockItem, active && styles.dockItemActive, pressed && styles.pressedState]}
            >
              <View style={[styles.dockIconWrap, active && styles.dockIconActive]}><MaterialCommunityIcons name={tab.icon} size={21} color={active ? colors.primary : colors.textMuted} /></View>
              <Text style={[styles.dockLabel, active && styles.dockLabelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function ShortcutCard({
  icon,
  title,
  subtitle,
  color,
  onPress
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.shortcutCard, pressed && styles.pressedState]}>
      <View style={[styles.shortcutIconBubble, { backgroundColor: `${color}15` }]}>
        <MaterialCommunityIcons name={icon} size={22} color={color} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}><Text style={styles.shortcutTitle}>{title}</Text><Text style={styles.shortcutSubtitle}>{subtitle}</Text></View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textSubtle} />
    </Pressable>
  );
}

export function EmptyState({ icon, title, description }: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  title: string;
  description: string;
}) {
  return <View style={styles.emptyCard}>
    <View style={[styles.brandMark, { width: 52, height: 52, borderRadius: 18 }]}><MaterialCommunityIcons name={icon} size={26} color={colors.primary} /></View>
    <Text style={styles.emptyCardTitle}>{title}</Text>
    <Text style={styles.emptyCardSub}>{description}</Text>
  </View>;
}
