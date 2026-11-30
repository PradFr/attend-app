import { useHardwareBack } from './lib/use-hardware-back';
import { readAuth, saveAuth } from './lib/auth-storage';
import { useState, useEffect } from "react";
import { Platform, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context';
import { StatusBar } from "expo-status-bar";
import { logout, type AuthSession, type MobileTimetableSlot } from "./lib/api";
import type { Screen, Role } from "./lib/navigation";
import { styles } from "./styles";
import { Header, Dock } from "./components/ui";
import { FacultyClassQrModal } from "./components/ClassQrModals";
import { StudentSession } from './screens/StudentSession';
import { LoginScreen } from "./screens/LoginScreen";
import { Home } from "./screens/Home";
import { TimetableScreen } from "./screens/TimetableScreen";
import { UniversalScanner } from "./screens/UniversalScanner";
import { ProfileScreen } from "./screens/ProfileScreen";
import { CaptureBoundary } from './components/CaptureBoundary';

export default function App() {
  return <SafeAreaProvider initialMetrics={initialWindowMetrics}><CaptureBoundary><AttendanceApp /></CaptureBoundary></SafeAreaProvider>;
}

function AttendanceApp() {
  const [connectionReady, setConnectionReady] = useState(false);
  useEffect(() => { void readAuth().then(setAuth).finally(() => setConnectionReady(true)); }, []);
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const [screen, setScreen] = useState<Screen>("home");

  // Active Class-Specific QR Modals State
  const [studentQrSlot, setStudentQrSlot] = useState<MobileTimetableSlot | null>(null);
  const [facultyQrSlot, setFacultyQrSlot] = useState<MobileTimetableSlot | null>(null);

  useHardwareBack(() => {
    if (studentQrSlot) { setStudentQrSlot(null); return true; }
    if (facultyQrSlot) { setFacultyQrSlot(null); return true; }
    // Timetable handles its batch detail before returning home.
    if (screen !== 'home' && screen !== 'timetable') { setScreen('home'); return true; }
    return false;
  });

  if (!connectionReady) return <View style={styles.permissionScreen}><Text style={styles.loadingText}>Opening attendance...</Text></View>;
  if (!auth) return <LoginScreen onAuthenticated={session => { void saveAuth(session).then(() => setAuth(session)).catch(() => alert('Could not save sign-in. Please try again.')); }} />;

  const role: Role =
    auth.user.role.toLowerCase().includes("prof") || auth.user.role.toLowerCase().includes("faculty")
      ? "faculty"
      : "student";

  const handleSignOut = async () => {
    try {
      await logout(auth.token);
    } catch {
      // Clear local session even if the server token already expired or network fails.
    }
    await saveAuth(null);
    setFacultyQrSlot(null);
    setStudentQrSlot(null);
    setScreen("home");
    setAuth(null);
  };

  if (studentQrSlot) return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><View style={styles.frame}><StudentSession auth={auth} slot={studentQrSlot} onBack={() => setStudentQrSlot(null)} /></View></SafeAreaView>;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.frame}>
        {screen !== 'scanner' && <Header
          name={auth.user.fullName}
          role={role}
          onOpenProfile={() => setScreen("profile")}
        />}

        {screen === "home" && (
          <Home
            role={role}
            auth={auth}
            onNavigate={setScreen}
            onOpenStudentQr={(slot) => setStudentQrSlot(slot)}
            onOpenFacultyQr={(slot) => setFacultyQrSlot(slot)}
          />
        )}

        {screen === "timetable" && (
          <TimetableScreen
            auth={auth}
            role={role}
            onNavigate={setScreen}
            onOpenStudentQr={(slot) => setStudentQrSlot(slot)}
            onOpenFacultyQr={(slot) => setFacultyQrSlot(slot)}
            onBack={() => setScreen("home")}
          />
        )}

        {screen === "scanner" && (
          <UniversalScanner
            auth={auth}
            role={role}
            onBack={() => setScreen("home")}
          />
        )}

        {screen === "profile" && (
          <ProfileScreen
            auth={auth}
            role={role}
            onBack={() => setScreen("home")}
            onSignOut={Platform.OS === "web" && role === "faculty" ? handleSignOut : undefined}
          />
        )}

        {screen !== 'scanner' && <Dock role={role} screen={screen} onNavigate={setScreen} />}

        {/* Faculty Live Classroom QR Broadcast Modal */}
        {facultyQrSlot && (
          <FacultyClassQrModal
            auth={auth}
            slot={facultyQrSlot}
            visible={Boolean(facultyQrSlot)}
            onClose={() => setFacultyQrSlot(null)}
          />
        )}

      </View>
    </SafeAreaView>
  );
}
