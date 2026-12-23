export type SearchProps = {
  value: string | undefined;
  onChangeText: (text: string) => void;
  placeholder: string;
  onScanPress?: () => void;
};
