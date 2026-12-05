// type the barcode by hand when the camera can't read it

import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { hasValidCheckDigit } from '../barcode';
import { Button } from '../components/ui';
import { findProduct } from '../products';
import { colors } from '../theme';

export default function EnterBarcodeScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  function find() {
    const clean = code.replace(/\s/g, '');
    if (!/^\d+$/.test(clean)) {
      setMessage('Numbers only, please.');
      return;
    }
    if (![8, 12, 13].includes(clean.length)) {
      setMessage(`That's ${clean.length} digits. Most barcodes have 13.`);
      return;
    }
    // 8 digits could be UPC-E, which has a different check, so only check the others
    if (clean.length !== 8 && !hasValidCheckDigit(clean)) {
      setMessage('One of the numbers looks wrong. Check them again.');
      return;
    }
    const product = findProduct(clean);
    if (product) {
      router.replace(`/product/${product.barcode}`);
    } else {
      setMessage(`We don't have ${clean} yet.`);
    }
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.label}>The numbers under the barcode</Text>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={(text) => {
          setCode(text);
          setMessage(null);
        }}
        keyboardType="number-pad"
        returnKeyType="search"
        onSubmitEditing={find}
        placeholder="8850000000000"
        placeholderTextColor={colors.border}
        maxLength={16}
        autoFocus
      />
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <Button label="Find product" onPress={find} disabled={code.trim() === ''} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  label: {
    fontSize: 15,
    color: colors.muted,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 24,
    letterSpacing: 2,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  message: {
    color: colors.warning,
    fontSize: 15,
  },
});
