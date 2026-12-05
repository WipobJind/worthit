// check the last digit of an EAN-13, EAN-8 or UPC-A barcode
export function hasValidCheckDigit(code: string): boolean {
  if (!/^\d+$/.test(code) || ![8, 12, 13].includes(code.length)) {
    return false;
  }
  const digits = code.split('').map(Number);
  const checkDigit = digits.pop()!;
  let sum = 0;
  digits.reverse().forEach((digit, i) => {
    sum += i % 2 === 0 ? digit * 3 : digit;
  });
  return (10 - (sum % 10)) % 10 === checkDigit;
}

// barcodes to try when looking a product up.
// some phones read a 12 digit UPC-A, others add a 0 in front to make it 13 digits
export function barcodeVariants(code: string): string[] {
  const clean = code.trim();
  const variants = [clean];
  if (clean.length === 12) variants.push(`0${clean}`);
  if (clean.length === 13 && clean.startsWith('0')) variants.push(clean.slice(1));
  return variants;
}
