export type BarcodeScannerModalProps = {
  isVisible: boolean;
  onClose: () => void;
  onScan: (barcode: string) => void;
};

export type UseSetupBarcodeScannerModalResult = {
  handlers: {
    handleBarcodeScanned: (result: {data: string}) => void;
    handleRequestPermission: () => void;
  };
  viewState: {
    shouldShowCamera: boolean;
    shouldShowPermissionRequest: boolean;
  };
};
