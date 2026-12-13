// scan screen: point the camera at a barcode, open the product

import { useCallback, useRef, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { BarcodeScanningResult, BarcodeType, CameraView, useCameraPermissions } from 'expo-camera';
import { useFocusEffect, useIsFocused, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { hasValidCheckDigit } from '../barcode';
import { Button } from '../components/ui';
import { findProduct } from '../products';
import { colors } from '../theme';

const PRODUCT_BARCODE_TYPES: BarcodeType[] = ['ean13', 'ean8', 'upc_a', 'upc_e'];

type Problem = { kind: 'not-found' | 'unreadable'; code: string } | null;

export default function ScanScreen() {
  const router = useRouter();
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [torchOn, setTorchOn] = useState(false);
  const [problem, setProblem] = useState<Problem>(null);
  // the camera can fire a few times for one barcode, this stops duplicates
  const locked = useRef(false);

  // back on this screen: scan again
  useFocusEffect(
    useCallback(() => {
      locked.current = false;
      setProblem(null);
    }, []),
  );

  function handleScan(result: BarcodeScanningResult) {
    if (locked.current) return;
    locked.current = true;

    const code = result.data.trim();
    const isUpcE = result.type.toLowerCase().replace(/[^a-z]/g, '').includes('upce');
    if (!isUpcE && !hasValidCheckDigit(code)) {
      setProblem({ kind: 'unreadable', code });
      return;
    }

    const product = findProduct(code);
    if (product) {
      setTorchOn(false);
      router.push(`/product/${product.barcode}`);
    } else {
      setProblem({ kind: 'not-found', code });
    }
  }

  function scanAgain() {
    setProblem(null);
    locked.current = false;
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>WorthIt</Text>
        <Text style={styles.subtitle}>Scan the barcode of a 7-Eleven product</Text>
      </View>

      <View style={styles.cameraBox}>
        {!permission ? null : !permission.granted ? (
          <View style={styles.permission}>
            <Text style={styles.permissionText}>WorthIt needs the camera to scan barcodes.</Text>
            {permission.canAskAgain ? (
              <Button label="Allow camera" onPress={requestPermission} />
            ) : (
              <Button label="Open settings" onPress={() => Linking.openSettings()} />
            )}
          </View>
        ) : isFocused ? (
          <>
            <CameraView
              style={StyleSheet.absoluteFill}
              facing="back"
              enableTorch={torchOn}
              barcodeScannerSettings={{ barcodeTypes: PRODUCT_BARCODE_TYPES }}
              onBarcodeScanned={problem ? undefined : handleScan}
            />
            <View style={styles.aimFrame} pointerEvents="none" />
            <Pressable style={styles.torch} onPress={() => setTorchOn(!torchOn)}>
              <Text style={styles.torchText}>{torchOn ? 'Light off' : 'Light on'}</Text>
            </Pressable>
          </>
        ) : null}
      </View>

      <View style={styles.panel}>
        {problem ? (
          <View style={styles.problem}>
            <Text style={styles.problemTitle}>
              {problem.kind === 'not-found' ? "We don't have this product yet" : "Couldn't read the barcode"}
            </Text>
            <Text style={styles.problemText}>
              {problem.kind === 'not-found'
                ? `Barcode ${problem.code} is not in our list.`
                : 'Hold the phone steady and try again, or type the numbers.'}
            </Text>
            <View style={styles.row}>
              <View style={styles.flex}>
                <Button label="Scan again" onPress={scanAgain} />
              </View>
              <View style={styles.flex}>
                <Button label="Type barcode" variant="secondary" onPress={() => router.push('/enter')} />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.row}>
            <View style={styles.flex}>
              <Button label="Type barcode" variant="secondary" onPress={() => router.push('/enter')} />
            </View>
            <View style={styles.flex}>
              <Button label="All products" variant="secondary" onPress={() => router.push('/products')} />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 15,
    color: colors.muted,
    marginTop: 2,
  },
  cameraBox: {
    flex: 1,
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aimFrame: {
    width: '80%',
    height: 140,
    borderWidth: 3,
    borderColor: '#4ade80',
    borderRadius: 12,
  },
  torch: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  torchText: {
    color: '#fff',
    fontWeight: '600',
  },
  permission: {
    padding: 24,
    gap: 16,
    alignItems: 'center',
  },
  permissionText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  panel: {
    padding: 16,
  },
  problem: {
    backgroundColor: colors.warningLight,
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  problemTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.warning,
  },
  problemText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  flex: {
    flex: 1,
  },
});
