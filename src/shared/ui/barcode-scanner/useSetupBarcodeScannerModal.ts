import {useCameraPermissions} from 'expo-camera';
import {useCallback, useEffect, useRef} from 'react';
import {AppState, Linking} from 'react-native';

import {
  BarcodeScannerModalProps,
  UseSetupBarcodeScannerModalResult,
} from './barcodeScanner.types';

export function useSetupBarcodeScannerModal({
  isVisible,
  onScan,
}: BarcodeScannerModalProps): UseSetupBarcodeScannerModalResult {
  const [permission, requestPermission, refreshPermission] =
    useCameraPermissions();
  // The camera keeps emitting the same code while it is in frame.
  const hasScannedRef = useRef(false);
  const isUndetermined = permission?.status === 'undetermined';

  useEffect(() => {
    if (isVisible) {
      hasScannedRef.current = false;
    }
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && isUndetermined) {
      requestPermission();
    }
  }, [isUndetermined, isVisible, requestPermission]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    // Picks up a permission granted in the system settings.
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        refreshPermission();
      }
    });

    return () => subscription.remove();
  }, [isVisible, refreshPermission]);

  const handleBarcodeScanned = useCallback(
    ({data}: {data: string}) => {
      const barcode = data.trim();

      if (hasScannedRef.current || !barcode) {
        return;
      }

      hasScannedRef.current = true;
      onScan(barcode);
    },
    [onScan],
  );

  const handleRequestPermission = useCallback(() => {
    if (permission?.canAskAgain) {
      requestPermission();
      return;
    }

    Linking.openSettings();
  }, [permission?.canAskAgain, requestPermission]);

  return {
    handlers: {
      handleBarcodeScanned,
      handleRequestPermission,
    },
    viewState: {
      shouldShowCamera: isVisible && !!permission?.granted,
      shouldShowPermissionRequest: permission?.status === 'denied',
    },
  };
}
