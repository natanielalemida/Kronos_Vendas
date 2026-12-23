/**
 * iOS reports UPC-A as an EAN-13 with a leading zero while Android reports the
 * 12 digits, so both spellings must match the stored barcode.
 */
export function getBarcodeCandidates(barcode: string): string[] {
  const normalizedBarcode = barcode.trim();

  if (!normalizedBarcode) {
    return [];
  }

  if (/^\d{12}$/.test(normalizedBarcode)) {
    return [normalizedBarcode, `0${normalizedBarcode}`];
  }

  if (/^0\d{12}$/.test(normalizedBarcode)) {
    return [normalizedBarcode, normalizedBarcode.slice(1)];
  }

  return [normalizedBarcode];
}
