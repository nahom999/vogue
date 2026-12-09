import React from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Colors, Layout } from '../theme/tokens';

interface PhoneFrameProps {
  children: React.ReactNode;
}

/**
 * On Android/iOS, renders full-bleed. On wide desktop web viewports,
 * centers a crisp 420px mobile device frame for presentation clarity.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const { width } = useWindowDimensions();
  const isDesktopWeb = Platform.OS === 'web' && width > 560;

  if (!isDesktopWeb) {
    return <View style={styles.nativeContainer}>{children}</View>;
  }

  return (
    <View style={styles.webBackdrop}>
      <View style={styles.phoneShell}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  nativeContainer: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  webBackdrop: {
    flex: 1,
    backgroundColor: '#1E1A16',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  phoneShell: {
    width: '100%',
    maxWidth: Layout.maxPhoneWidth,
    height: '100%',
    maxHeight: 880,
    backgroundColor: Colors.warmIvory,
    borderRadius: 34,
    overflow: 'hidden',
    borderWidth: 6,
    borderColor: '#352F28',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.45,
    shadowRadius: 36,
  },
});
