import React from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  platform: { OS: 'web' as 'web' | 'android' | 'ios' },
  getMyProfile: vi.fn(),
}));

vi.mock('react-native', () => ({
  Platform: mocks.platform,
  Pressable: 'Pressable',
  ScrollView: 'ScrollView',
  Text: 'Text',
  View: 'View',
  Modal: 'Modal',
  KeyboardAvoidingView: 'KeyboardAvoidingView',
  StyleSheet: { create: (styles: unknown) => styles, absoluteFill: {} },
}));
vi.mock('react-native-safe-area-context', () => ({
  SafeAreaView: 'SafeAreaView',
  SafeAreaProvider: 'SafeAreaProvider',
  initialWindowMetrics: null,
}));
vi.mock('@expo/vector-icons/MaterialCommunityIcons', () => ({ default: 'Icon' }));
vi.mock('../lib/api', () => ({
  getMyProfile: mocks.getMyProfile,
}));

import { ProfileScreen } from '../screens/ProfileScreen';

const auth = {
  token: 'token',
  user: { role: 'faculty', fullName: 'Professor One' },
} as any;

let tree: ReactTestRenderer;
const render = async (element: React.ReactElement) => {
  await act(async () => {
    tree = create(element);
  });
};
const text = () => JSON.stringify(tree.toJSON());

beforeEach(() => {
  (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
  mocks.platform.OS = 'web';
  mocks.getMyProfile.mockReset();
  mocks.getMyProfile.mockResolvedValue({ user: { fullName: 'Professor One', email: 'prof@kahe.edu' } });
});

afterEach(async () => {
  if (tree!) await act(async () => tree.unmount());
});

describe('web faculty sign out', () => {
  it('shows Sign out for faculty on web and calls onSignOut when pressed', async () => {
    const onSignOut = vi.fn().mockResolvedValue(undefined);
    await render(<ProfileScreen auth={auth} role="faculty" onBack={vi.fn()} onSignOut={onSignOut} />);
    expect(text()).toContain('Sign out');
    const signOutBtn = tree.root.findAllByType('Pressable' as any).find(item =>
      item.findAllByType('Text' as any).some(label => label.props.children === 'Sign out')
    );
    expect(signOutBtn).toBeDefined();
    await act(async () => {
      await signOutBtn!.props.onPress();
    });
    expect(onSignOut).toHaveBeenCalledOnce();
  });

  it('hides Sign out for students on web', async () => {
    await render(<ProfileScreen auth={auth} role="student" onBack={vi.fn()} onSignOut={vi.fn()} />);
    expect(text()).not.toContain('Sign out');
  });

  it('hides Sign out for faculty on native mobile', async () => {
    mocks.platform.OS = 'android';
    await render(<ProfileScreen auth={auth} role="faculty" onBack={vi.fn()} onSignOut={vi.fn()} />);
    expect(text()).not.toContain('Sign out');
  });
});
