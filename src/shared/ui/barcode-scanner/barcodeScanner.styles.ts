import {StyleSheet} from 'react-native';

import {colors, radius, spacing, typography} from '@/shared/theme';

export const barcodeScannerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  frame: {
    width: '100%',
    height: 180,
    borderWidth: 2,
    borderColor: colors.white,
    borderRadius: radius.lg,
  },
  message: {
    ...typography.bodyMd,
    color: colors.white,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  permissionButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: radius.pill,
  },
  permissionButtonLabel: {
    ...typography.bodyMd,
    color: colors.white,
  },
  closeButton: {
    position: 'absolute',
    top: spacing.xxl,
    right: spacing.md,
    padding: spacing.xs,
  },
});
