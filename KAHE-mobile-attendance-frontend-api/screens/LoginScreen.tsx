import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Image, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef, useState } from 'react';
import { login, type AuthSession } from '../lib/api';
import { colors, getErrorMessage } from '../theme';
import { styles } from '../styles';
import { Action } from '../components/ui';

export function LoginScreen({ onAuthenticated }: { onAuthenticated: (auth: AuthSession) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roleType, setRoleType] = useState<'student' | 'faculty'>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<'email' | 'password' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const passwordInput = useRef<TextInput>(null);
  const scroll = useRef<ScrollView>(null);
  const focusedField = useRef<'email' | 'password' | null>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const wide = useWindowDimensions().width >= 850;
  const revealPassword = () => {
    if (focusedField.current === 'password') scroll.current?.scrollToEnd({ animated: true });
  };
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
      revealPassword();
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => { show.remove(); hide.remove(); };
  }, []);
  const focusField = (field: 'email' | 'password') => {
    focusedField.current = field;
    setFocused(field);
    if (keyboardVisible && field === 'password') revealPassword();
  };

  const handleLogin = async () => {
    if (loading) return;
    setLoading(true); setError('');
    try { onAuthenticated(await login(email.trim(), password)); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  };

  return <SafeAreaView style={styles.safe}>
    <StatusBar style="dark" />
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined}>
      <ScrollView ref={scroll} style={{ flex: 1 }} onLayout={() => { if (keyboardVisible) revealPassword(); }} onContentSizeChange={() => { if (keyboardVisible) revealPassword(); }}
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'} keyboardShouldPersistTaps="handled" keyboardDismissMode="none" showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.loginContainer, wide && styles.loginWide, keyboardVisible && { justifyContent: 'flex-start', paddingTop: 12, paddingBottom: 24, gap: 12 }]}>
        <View style={[styles.loginBrand, wide && styles.loginBrandWide, keyboardVisible && { padding: 14, gap: 0, minHeight: 0 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={styles.loginCrest}><Image source={require('../assets/university-logo.png')} style={styles.loginCrestImage} resizeMode="contain" accessibilityLabel="Karpagam Academy of Higher Education logo" /></View>
            <View style={{ flex: 1 }}><Text style={styles.loginBrandLabel}>KARPAGAM ACADEMY</Text><Text style={styles.loginBrandLabel}>OF HIGHER EDUCATION</Text></View>
          </View>
          {!keyboardVisible && <View style={{ gap: 14 }}>
            <Text style={[styles.loginBrandTitle, wide && styles.loginBrandTitleWide]}>Your campus.{ '\n' }Your day, in sync.</Text>
            <Text style={styles.loginBrandDescription}>Classes, check-ins and attendance. Everything you need for the day ahead.</Text>
          </View>}
          {wide && !keyboardVisible && <View style={{ gap: 18, paddingTop: 24 }}>
            {([{ icon: 'calendar-outline', text: 'Your weekly timetable' }, { icon: 'qrcode-scan', text: 'Simple classroom check-ins' }, { icon: 'check-circle-outline', text: 'Attendance you can keep track of' }] as const).map(item =>
              <View key={item.text} style={styles.loginFeature}><MaterialCommunityIcons name={item.icon} size={20} color={colors.lime} /><Text style={styles.loginFeatureText}>{item.text}</Text></View>)}
          </View>}
        </View>
        <View style={[styles.loginFormColumn, wide && styles.loginFormWide]}>
          <View style={styles.formCard}>
            <Text style={[styles.eyebrow, { color: colors.primary, marginBottom: 10 }]}>KAHE ATTENDANCE</Text>
            <Text accessibilityRole="header" style={styles.loginMainTitle}>Welcome back.</Text>
            <Text style={styles.loginSubtitle}>Sign in with your university account.</Text>
            <View accessibilityRole="tablist" style={styles.roleToggleContainer}>
              {(['student', 'faculty'] as const).map(role => <Pressable key={role} accessibilityRole="tab" accessibilityState={{ selected: roleType === role }} aria-selected={roleType === role}
                onPress={() => { setRoleType(role); setError(''); }} style={[styles.roleToggleButton, roleType === role && styles.roleToggleActive]}>
                <MaterialCommunityIcons name={role === 'student' ? 'account-school-outline' : 'card-account-details-outline'} size={18} color={roleType === role ? colors.primary : colors.textMuted} />
                <Text style={[styles.roleToggleText, roleType === role && styles.roleToggleTextActive]}>{role === 'student' ? 'Student' : 'Faculty'}</Text>
              </Pressable>)}
            </View>
            <Text style={styles.fieldLabel}>University email</Text>
            <View style={[styles.inputContainer, focused === 'email' && styles.inputFocused]}>
              <MaterialCommunityIcons name="email-outline" size={19} color={colors.textSubtle} />
              <TextInput value={email} onChangeText={setEmail} onFocus={() => focusField('email')} onBlur={() => { focusedField.current = null; setFocused(null); }} autoCapitalize="none" autoCorrect={false}
                autoComplete="email" accessibilityLabel="University email" keyboardType="email-address" returnKeyType="next" onSubmitEditing={() => passwordInput.current?.focus()}
                placeholder="you@kahedu.edu.in" placeholderTextColor={colors.textSubtle} style={styles.textInput} />
            </View>
            <Text style={[styles.fieldLabel, { marginTop: 20 }]}>Password</Text>
            <View style={[styles.inputContainer, focused === 'password' && styles.inputFocused]}>
              <MaterialCommunityIcons name="lock-outline" size={19} color={colors.textSubtle} />
              <TextInput ref={passwordInput} value={password} onChangeText={setPassword} onFocus={() => focusField('password')} onBlur={() => { focusedField.current = null; setFocused(null); }} secureTextEntry={!showPassword}
                accessibilityLabel="Password" autoComplete="current-password" returnKeyType="go" onSubmitEditing={() => void handleLogin()} placeholder="Enter your password" placeholderTextColor={colors.textSubtle} style={styles.textInput} />
              <Pressable accessibilityRole="button" accessibilityLabel={showPassword ? 'Hide password' : 'Show password'} onPress={() => setShowPassword(value => !value)} style={styles.passwordToggle}>
                <MaterialCommunityIcons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
              </Pressable>
            </View>
            {!!error && <View style={styles.errorBanner} accessibilityRole="alert"><MaterialCommunityIcons name="alert-circle-outline" size={18} color={colors.danger} /><Text style={[styles.errorBannerText, { flex: 1 }]}>{error}</Text></View>}
            <View style={{ marginTop: 24 }}><Action onPress={() => void handleLogin()} disabled={loading}>
              {loading && <ActivityIndicator size="small" color="#fff" />}<Text style={styles.actionPrimaryText}>{loading ? 'Signing in...' : 'Sign in'}</Text>
              {!loading && <MaterialCommunityIcons name="arrow-right" size={19} color="#fff" />}
            </Action></View>
            <View style={styles.helperRow}><MaterialCommunityIcons name="school-outline" size={17} color={colors.textMuted} /><Text style={styles.helperText}>Use the account provided by your institution.</Text></View>
          </View>
          {!keyboardVisible && <Text style={styles.loginFooter}>Made for your campus. Ready for your day.</Text>}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
