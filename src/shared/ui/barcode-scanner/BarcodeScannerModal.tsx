import {Ionicons} from '@expo/vector-icons';
import {BarcodeSettings, CameraView} from 'expo-camera';
import React from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import {colors} from '@/shared/theme';

import {barcodeScannerStyles as styles} from './barcodeScanner.styles';
import {BarcodeScannerModalProps} from './barcodeScanner.types';
import {useSetupBarcodeScannerModal} from './useSetupBarcodeScannerModal';

const BARCODE_SCANNER_SETTINGS: BarcodeSettings = {
  barcodeTypes: [
    'ean13',
    'ean8',
    'upc_a',
    'upc_e',
    'code128',
    'code39',
    'itf14',
  ],
};

export function BarcodeScannerModal(props: BarcodeScannerModalProps) {
  const {handlers, viewState} = useSetupBarcodeScannerModal(props);

  // No close animation: iOS drops a modal presented while another is dismissing.
  return (
    <Modal
      animationType="none"
      visible={props.isVisible}
      onRequestClose={props.onClose}>
      <View style={styles.container}>
        {viewState.shouldShowCamera ? (
          <>
            <CameraView
              style={StyleSheet.absoluteFill}
              facing="back"
              barcodeScannerSettings={BARCODE_SCANNER_SETTINGS}
              onBarcodeScanned={handlers.handleBarcodeScanned}
            />
            <View style={styles.overlay} pointerEvents="none">
              <View style={styles.frame} />
              <Text style={styles.message}>
                Aponte a câmera para o código de barras
              </Text>
            </View>
          </>
        ) : null}

        {viewState.shouldShowPermissionRequest ? (
          <View style={styles.overlay}>
            <Text style={styles.message}>
              Permita o acesso à câmera para ler o código de barras.
            </Text>
            <TouchableOpacity
              style={styles.permissionButton}
              onPress={handlers.handleRequestPermission}>
              <Text style={styles.permissionButtonLabel}>Permitir câmera</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <TouchableOpacity
          accessibilityLabel="Fechar leitor"
          accessibilityRole="button"
          style={styles.closeButton}
          onPress={props.onClose}>
          <Ionicons name="close" size={32} color={colors.white} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
