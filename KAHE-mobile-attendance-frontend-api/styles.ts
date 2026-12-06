import { StyleSheet } from "react-native";
import { colors } from "./theme";
export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  frame: { flex: 1, width: '100%', maxWidth: 1040, alignSelf: 'center', backgroundColor: colors.bg },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, gap: 12 },
  screen: { flex: 1 },
  screenContent: { paddingHorizontal: 22, paddingTop: 24, paddingBottom: 32, gap: 14 },
  pressedState: { opacity: 0.78, transform: [{ scale: 0.99 }] },

  // Header Bar
  headerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, paddingVertical: 16, backgroundColor: colors.bg, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minWidth: 0 },
  avatarBubble: { width: 44, height: 44, borderRadius: 16, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.primaryBorder },
  avatarText: { fontSize: 14, fontWeight: "800", color: colors.primary },
  headerGreeting: { fontSize: 16, fontWeight: '700', letterSpacing: -0.4, color: colors.text },
  headerRolePill: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 },
  liveIndicatorDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primaryLight },
  headerRoleText: { fontSize: 9, letterSpacing: 1.5, color: colors.textMuted, fontWeight: '700' },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  headerIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.cardSubtle,
    alignItems: "center",
    justifyContent: "center"
  },

  // Hero Card
  heroCard: { backgroundColor: colors.forest, borderRadius: 26, padding: 25, position: 'relative', overflow: 'hidden' },
  heroDecorationOne: {
    position: "absolute",
    right: -30,
    top: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.08)"
  },
  heroDecorationTwo: {
    position: "absolute",
    right: 30,
    bottom: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 255, 255, 0.04)"
  },
  heroTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  heroTagPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#294F2D', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 },
  heroTagText: { fontSize: 10, fontWeight: '700', color: colors.lime, letterSpacing: 1 },
  heroDateText: { fontSize: 12, color: '#CDDCD0', fontWeight: '500' },
  heroTitle: { fontSize: 30, fontWeight: '700', letterSpacing: -1.1, color: '#fff', marginTop: 18, lineHeight: 38 },
  heroEmphasis: { color: "#86EFAC" },
  heroLead: { fontSize: 14, color: '#CDDCD0', marginTop: 8, lineHeight: 22, maxWidth: 450 },
  heroActionPill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, alignSelf: 'flex-start', backgroundColor: colors.lime, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 14, marginTop: 22 },
  heroActionText: { fontSize: 14, fontWeight: '700', color: colors.forest },

  // Sections
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, marginBottom: 4, gap: 10 },
  sectionTitleBlock: {
    flex: 1,
    minWidth: 0,
    flexDirection: "column",
    alignItems: "flex-start"
  },
  sectionKicker: { fontSize: 11, fontWeight: "700", color: colors.primary, letterSpacing: 0.8, marginBottom: 4 },
  sectionHeading: { fontSize: 19, fontWeight: '700', color: colors.text, letterSpacing: -0.4 },
  seeAllLink: { flexDirection: "row", alignItems: "center", gap: 2, paddingVertical: 2 },
  seeAllText: { fontSize: 12, fontWeight: "700", color: colors.primary },
  counterBadgeCompact: { backgroundColor: colors.primarySoft, paddingHorizontal: 7, paddingVertical: 2.5, borderRadius: 5 },
  counterBadgeCompactText: { fontSize: 10.5, fontWeight: "800", color: colors.primary },

  // Compact Today's Schedule Card
  compactSlotCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3.5,
    borderLeftColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.border
  },
  compactSlotHeader: {
    flexWrap: 'wrap',
    gap: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  batchCodePillCompact: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  batchCodePillCompactText: { fontSize: 10, fontWeight: "800", color: colors.primary },
  compactSlotTitle: { fontSize: 15, fontWeight: "700", color: colors.text, flexShrink: 1 },
  timeTagCompact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: colors.cardSubtle,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5
  },
  timeTagCompactText: { fontSize: 10.5, fontWeight: "700", color: colors.text },
  compactSlotMetaRow: { flexDirection: "row", flexWrap: 'wrap', gap: 10, marginTop: 8, alignItems: "center" },
  compactSlotMetaItem: { flexDirection: "row", alignItems: "center", gap: 3, maxWidth: '100%' },
  compactSlotMetaText: { fontSize: 12, color: colors.textMuted, flexShrink: 1 },

  // Compact Batch Card
  compactBatchCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border
  },
  compactBatchTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  compactBatchTitle: { fontSize: 15, fontWeight: "700", color: colors.text, flexShrink: 1 },
  compactBatchMembers: { fontSize: 11, color: colors.textMuted, fontWeight: "600" },
  compactBatchDesc: { fontSize: 13, color: colors.textMuted, marginTop: 6, lineHeight: 19 },

  // Compact Empty State
  emptyCardCompact: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8
  },
  emptyCardTitleCompact: { fontSize: 12.5, fontWeight: "700", color: colors.text, marginTop: 6 },
  emptyCardLink: { marginTop: 6 },
  emptyCardLinkText: { fontSize: 11.5, fontWeight: "700", color: colors.primary },

  // General Timetable / Empty State Styles
  emptyCard: { backgroundColor: colors.card, borderRadius: 20, padding: 26, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, gap: 6 },
  emptyCardTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 8 },
  emptyCardSub: { fontSize: 13, color: colors.textMuted, textAlign: 'center', marginTop: 3, lineHeight: 21, maxWidth: 320 },
  batchCodePill: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  batchCodePillText: { fontSize: 11, fontWeight: "800", color: colors.primary },
  timeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.cardSubtle,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  timeTagText: { fontSize: 11, fontWeight: "700", color: colors.text },

  // Shortcuts Grid
  shortcutGrid: { gap: 10, marginTop: 4 },
  shortcutCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border },
  shortcutIconBubble: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  shortcutTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  shortcutSubtitle: { fontSize: 12, color: colors.textMuted, marginTop: 4, lineHeight: 18 },

  // Day Selector Bar
  daySelectorBar: { flexDirection: 'row', gap: 8, paddingVertical: 6 },
  dayButton: { minWidth: 48, minHeight: 58, paddingHorizontal: 11, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, gap: 5 },
  dayButtonActive: { backgroundColor: colors.forest, borderColor: colors.forest },
  dayButtonText: { fontSize: 13, fontWeight: '600', color: colors.textMuted },
  dayButtonTextActive: { color: "#FFFFFF" },
  todayIndicator: { marginTop: 2 },
  todayIndicatorActive: {},
  todayIndicatorText: { fontSize: 9, fontWeight: "700", color: colors.primary },
  todayIndicatorTextActive: { color: "#86EFAC" },

  // Timetable Card
  timetableCard: { backgroundColor: colors.card, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: colors.border, gap: 14 },
  timetableCardTop: { flexDirection: "row", flexWrap: 'wrap', gap: 8, justifyContent: "space-between", alignItems: "center" },
  timetableCardTitle: { fontSize: 19, fontWeight: '700', color: colors.text, letterSpacing: -0.4, lineHeight: 26 },
  timetableMetaRow: { flexDirection: "row", flexWrap: 'wrap', gap: 10, marginTop: 8, marginBottom: 14 },
  timetableMetaItem: { flexDirection: "row", alignItems: "center", gap: 4, maxWidth: '100%' },
  timetableMetaText: { fontSize: 12, color: colors.textMuted, flexShrink: 1 },
  slotActionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 10
  },
  slotActionButtonText: { fontSize: 13, fontWeight: "700", color: "#FFFFFF", textAlign: 'center', flexShrink: 1 },

  // Screen Header
  screenHeader: { marginBottom: 16 },
  screenKicker: { fontSize: 10, fontWeight: '700', color: colors.primary, letterSpacing: 1.5, marginBottom: 4 },
  screenTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.9, color: colors.text, marginTop: 4 },
  screenLead: { fontSize: 14, color: colors.textMuted, marginTop: 4, lineHeight: 22 },

  // Profile View Mode Card
  profileViewCard: { backgroundColor: colors.card, borderRadius: 22, padding: 24, borderWidth: 1, borderColor: colors.border },
  profileHeroRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  profileAvatarLarge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.primaryBorder
  },
  profileAvatarLargeText: { fontSize: 20, fontWeight: "800", color: colors.primary },
  profileNameDisplay: { fontSize: 21, fontWeight: '700', color: colors.text, letterSpacing: -0.5 },
  profileRoleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.cardSubtle,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 4
  },
  profileRoleBadgeText: { fontSize: 11, fontWeight: "700", color: colors.textMuted },
  profileDivider: { height: 1, backgroundColor: colors.border, marginVertical: 16 },
  profileInfoRow: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle, gap: 5 },
  profileInfoLabel: { fontSize: 12, fontWeight: '500', color: colors.textMuted },
  profileInfoValue: { fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 22 },
  editProfileButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    marginTop: 18
  },
  editProfileButtonText: { fontSize: 13.5, fontWeight: "800", color: "#FFFFFF" },

  // Form & Inputs
  formCard: { backgroundColor: colors.card, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: colors.border, width: '100%' },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.bg, borderRadius: 13, paddingHorizontal: 14, borderWidth: 1, borderColor: colors.border },
  textInput: { flex: 1, minHeight: 52, paddingVertical: 12, fontSize: 15, color: colors.text, minWidth: 0 },
  batchTimetableCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, marginBottom: 12, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  batchSessionCount: { fontSize: 13, color: colors.textMuted },
  passwordVisibilityButton: { minWidth: 44, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  scanResultOverlay: { position: 'absolute', left: 12, right: 12, bottom: 12, borderRadius: 14, padding: 14, backgroundColor: colors.card, borderWidth: 2, flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  scanResultTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  scanResultMessage: { fontSize: 13, lineHeight: 19, color: colors.textMuted, marginTop: 4 },
  textInputSimple: {
    height: 50,
    backgroundColor: colors.bg,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border
  },
  durationRow: { flexDirection: "row", gap: 8 },
  durationButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: colors.cardSubtle,
    borderWidth: 1,
    borderColor: colors.border
  },
  durationButtonActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  durationButtonText: { fontSize: 12, fontWeight: "700", color: colors.text },
  durationButtonTextActive: { color: "#FFFFFF" },

  // Department Chips
  deptChipGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  deptChip: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border
  },
  deptChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  deptChipText: { fontSize: 11, fontWeight: "700", color: colors.text },
  deptChipTextActive: { color: "#FFFFFF" },

  // Action Buttons
  actionPrimary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: colors.primary, borderRadius: 14, paddingVertical: 15, paddingHorizontal: 18, minHeight: 52 },
  actionPrimaryText: { fontSize: 14, fontWeight: "700", color: "#FFFFFF", textAlign: 'center', flexShrink: 1 },
  actionSecondary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primarySoft, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, minHeight: 48 },
  actionSecondaryText: { fontSize: 14, fontWeight: "700", color: colors.primary, textAlign: 'center', flexShrink: 1 },
  actionDanger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.danger,
    borderRadius: 12,
    paddingVertical: 13
  },
  actionPlain: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, minHeight: 44, paddingRight: 12 },
  actionDisabled: { opacity: 0.6 },
  backText: { fontSize: 13, fontWeight: "700", color: colors.primary },

  sessionTabs: { flexDirection: 'row', alignItems: 'stretch', gap: 6, padding: 4, backgroundColor: colors.cardSubtle, borderRadius: 16, marginVertical: 16, width: '100%' },
  sessionTab: { flex: 1, minWidth: 0, minHeight: 46, paddingHorizontal: 8, paddingVertical: 12, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sessionTabText: { fontSize: 13, fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  responsiveQrImage: { width: '100%', maxWidth: 260, aspectRatio: 1, alignSelf: 'center', backgroundColor: '#fff' },
  qrLoadingBox: { width: '100%', maxWidth: 260, aspectRatio: 1, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },

  // Pass Modal Specific
  passModalCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 22,
    gap: 12,
    alignItems: "stretch"
  },
  passModalTitle: { textAlign: 'center', fontSize: 16, fontWeight: "800", color: colors.text, marginTop: 2 },
  passDetailsRow: { flexDirection: "row", flexWrap: 'wrap', alignItems: "center", gap: 8, marginTop: 8, marginBottom: 12 },
  passTimeText: { textAlign: 'center', fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  passInstructions: { fontSize: 12, color: colors.textMuted, textAlign: "center", marginTop: 10, lineHeight: 16 },

  // Pass & QR Containers
  qrContainer: { width: '100%', alignItems: "center", padding: 12, backgroundColor: "#FFFFFF", borderRadius: 14 },
  qrImage: { width: '100%', maxWidth: 220, aspectRatio: 1, borderRadius: 8 },
  qrImageLarge: { width: '100%', maxWidth: 240, aspectRatio: 1, borderRadius: 8 },
  qrPlaceholder: { height: 180, justifyContent: "center", alignItems: "center" },
  qrExpText: { fontSize: 11, color: colors.textMuted, fontWeight: "600", marginTop: 8 },
  qrPresentationBox: { width: '100%', alignItems: "center", paddingVertical: 12 },
  qrPresentationNotice: { fontSize: 12, fontWeight: "600", color: colors.primary, marginTop: 8, textAlign: 'center' },

  // Camera & Viewfinder
  cameraContainer: { flex: 1, backgroundColor: "#000000" },
  viewfinderOverlay: { flex: 1, justifyContent: "space-between", padding: 24 },
  viewfinderHeader: { paddingTop: 20 },
  scanTargetBox: {
    width: 250,
    height: 250,
    alignSelf: "center",
    position: "relative",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 16
  },
  cornerBracket: { position: "absolute", width: 28, height: 28, borderColor: colors.primaryLight },
  cornerTopLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 },
  cornerTopRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 },
  cornerBottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 },
  cornerBottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 },
  scanInstructionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6
  },
  cameraErrorBanner: {
    backgroundColor: "rgba(220, 38, 38, 0.9)",
    borderRadius: 8,
    padding: 12,
    alignItems: "center"
  },
  cameraErrorText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
  permissionScreen: { flex: 1, justifyContent: "center", alignItems: "center", padding: 32, gap: 14 },
  permissionTitle: { fontSize: 18, fontWeight: "800", color: colors.text },
  permissionLead: { fontSize: 13, color: colors.textMuted, textAlign: "center", lineHeight: 18 },

  // Modals & Popups
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: 24
  },
  confirmCard: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 22,
    alignItems: "center"
  },
  confirmIconBubble: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  confirmTitle: { fontSize: 17, fontWeight: "800", color: colors.text, textAlign: "center" },
  confirmMessage: { fontSize: 13, color: colors.textMuted, textAlign: "center", marginTop: 6, lineHeight: 18 },
  confirmActionsRow: { flexDirection: "row", flexWrap: 'wrap', gap: 10, marginTop: 20, width: "100%" },
  confirmButtonSecondary: {
    flex: 1,
    flexBasis: 120,
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.cardSubtle
  },
  confirmButtonSecondaryText: { fontSize: 13, fontWeight: "700", color: colors.text, textAlign: 'center', flexShrink: 1 },
  confirmButtonPrimary: { flex: 1, flexBasis: 120, minHeight: 48, paddingHorizontal: 12, paddingVertical: 12, alignItems: "center", justifyContent: 'center', borderRadius: 10 },
  confirmButtonPrimaryText: { fontSize: 13, fontWeight: "700", color: "#FFFFFF", textAlign: 'center', flexShrink: 1 },

  resultCard: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    alignItems: "center"
  },
  resultSuccessBubble: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  resultBadge: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8
  },
  resultBadgeText: { fontSize: 10, fontWeight: "800", color: colors.primary },
  resultTitle: { fontSize: 24, fontWeight: "700", color: colors.text, textAlign: "center", marginTop: 12 },
  resultMessage: { fontSize: 13, color: colors.textMuted, textAlign: "center", marginTop: 6, lineHeight: 18 },
  resultDoneButton: {
    width: "100%",
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 20
  },
  resultDoneButtonText: { fontSize: 13, fontWeight: "800", color: "#FFFFFF" },

  // Banners & Loading
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.dangerSoft,
    padding: 10,
    borderRadius: 8,
    marginTop: 10
  },
  errorBannerText: { fontSize: 12, color: colors.danger, fontWeight: "600", flexShrink: 1 },
  successBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.primarySoft,
    padding: 10,
    borderRadius: 8,
    marginTop: 10
  },
  successBannerText: { fontSize: 12, color: colors.primary, fontWeight: "600", flex: 1 },
  loadingBox: { alignItems: "center", paddingVertical: 24, gap: 6 },
  loadingText: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },

  // Login Specific
  loginContainer: { width: '100%', maxWidth: 1100, alignSelf: 'center', flexGrow: 1, justifyContent: 'center', padding: 22, gap: 22 },
  loginHeader: { alignItems: "center", marginBottom: 24 },
  universityLogo: { width: 176, height: 172, marginBottom: 16 },
  universityKicker: { fontSize: 10, fontWeight: "700", color: colors.primary, letterSpacing: 1, textAlign: 'center' },
  loginMainTitle: { fontSize: 29, fontWeight: '700', letterSpacing: -0.9, color: colors.text, lineHeight: 36 },
  loginSubtitle: { fontSize: 14, color: colors.textMuted, marginTop: 8, lineHeight: 22 },
  roleToggleContainer: { flexDirection: 'row', backgroundColor: colors.cardSubtle, borderRadius: 13, padding: 4, marginTop: 24, marginBottom: 24 },
  roleToggleButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 12, minHeight: 46, borderRadius: 10 },
  roleToggleActive: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.primaryBorder },
  roleToggleText: { fontSize: 13, fontWeight: '600', color: colors.textMuted, flexShrink: 1, textAlign: 'center' },
  roleToggleTextActive: { color: colors.primary, fontWeight: "800" },
  // Dock
  dockContainer: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 10, alignItems: 'center', backgroundColor: colors.bg },
  dockPill: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 22, padding: 6, borderWidth: 1, borderColor: colors.border, width: '100%', maxWidth: 540, shadowColor: '#17372A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 16, elevation: 2 },
  dockItem: { flex: 1, minHeight: 58, alignItems: 'center', justifyContent: 'center', paddingVertical: 5, borderRadius: 16, gap: 3 },
  dockItemActive: { backgroundColor: colors.card },
  dockLabel: { fontSize: 10, fontWeight: '500', color: colors.textMuted, textAlign: 'center', flexShrink: 1 },
  dockLabelActive: { color: colors.primary, fontWeight: "800" },
  scannerContent: { padding: 20, paddingBottom: 28, gap: 14, alignItems: 'stretch' },
  fixedCameraBox: { width: '100%', maxWidth: 320, aspectRatio: 1, alignSelf: 'center', backgroundColor: '#101713', borderRadius: 18, overflow: 'hidden', marginVertical: 8 },
  fixedCameraGuide: { position: 'absolute', top: 22, bottom: 22, left: 22, right: 22 },
  presenceCheckbox: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  presenceText: { flex: 1, minWidth: 0, fontSize: 14, color: colors.text, lineHeight: 21 },
  scanStatusCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, backgroundColor: colors.primarySoft, minHeight: 76 },
  scanStatusText: { flex: 1, minWidth: 0, color: colors.text, fontSize: 14, lineHeight: 21 },
  scanOutcomeContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 20 },
  scanOutcomeCard: { width: '100%', maxWidth: 420, padding: 24, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', borderWidth: 1, borderColor: colors.border },

  // Shared visual language for the refreshed student and faculty screens.
  brandMark: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  headerLogoWrap: { width: 52, height: 52, borderRadius: 14, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  headerLogo: { width: 46, height: 46 },
  dockIconWrap: { paddingHorizontal: 13, paddingVertical: 4, borderRadius: 12 },
  dockIconActive: { backgroundColor: colors.primarySoft },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.5 },
  sessionTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sessionTimeText: { fontSize: 12, fontWeight: '500', color: colors.textMuted, lineHeight: 18 },
  sessionFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 2 },
  attendancePill: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 },
  attendancePillText: { fontSize: 11, fontWeight: '600' },
  statRow: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, minWidth: 0, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 20, padding: 18, gap: 10 },
  statValue: { fontSize: 30, fontWeight: '600', letterSpacing: -1.4, color: colors.text },
  statLabel: { fontSize: 12, color: colors.textMuted, lineHeight: 18 },
  homeColumns: { gap: 22 },
  homeMain: { flex: 1, minWidth: 0, gap: 14 },
  homeAside: { gap: 14 },
  batchRow: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 18, borderWidth: 1, borderColor: colors.border, borderRadius: 18, backgroundColor: colors.card },
  batchName: { color: colors.text, fontSize: 14, fontWeight: '600', lineHeight: 21 },
  batchDescription: { color: colors.textMuted, fontSize: 12, lineHeight: 19, marginTop: 4 },
  inlineLink: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  helperRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 20 },
  helperText: { fontSize: 12, color: colors.textMuted, lineHeight: 19, flexShrink: 1 },
  loginWide: { flexDirection: 'row', alignItems: 'center', gap: 48, paddingVertical: 48 },
  loginBrand: { backgroundColor: colors.forest, borderRadius: 28, padding: 26, overflow: 'hidden', gap: 20 },
  loginBrandWide: { flex: 1, minHeight: 570, padding: 40, justifyContent: 'space-between' },
  loginFormColumn: { width: '100%', maxWidth: 460, alignSelf: 'center' },
  loginFormWide: { flex: 1, minWidth: 0 },
  loginCrest: { width: 62, height: 62, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  loginCrestImage: { width: 52, height: 52 },
  loginBrandLabel: { color: '#D3E3D6', fontSize: 10, fontWeight: '700', letterSpacing: 1.5, lineHeight: 17 },
  loginBrandTitle: { color: '#fff', fontSize: 30, lineHeight: 37, fontWeight: '600', letterSpacing: -1.2 },
  loginBrandTitleWide: { fontSize: 50, lineHeight: 57, letterSpacing: -2.3 },
  loginBrandDescription: { color: '#CDDCD0', fontSize: 14, lineHeight: 23, maxWidth: 340 },
  loginFeature: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  loginFeatureText: { color: '#E4EEE5', fontSize: 13, fontWeight: '500' },
  loginFooter: { textAlign: 'center', color: colors.textMuted, fontSize: 11, marginTop: 18, lineHeight: 18 },
  inputFocused: { borderColor: colors.primary, backgroundColor: colors.card },
  passwordToggle: { width: 40, height: 48, justifyContent: 'center', alignItems: 'center' },
  profileNote: { flexDirection: 'row', gap: 10, padding: 16, backgroundColor: colors.primarySoft, borderRadius: 14, marginTop: 20 },
});
