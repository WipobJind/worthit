import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { getProductImage } from '../productImages';
import { colors } from '../theme';

export function Button(props: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}) {
  const secondary = props.variant === 'secondary';
  return (
    <Pressable
      onPress={props.onPress}
      disabled={props.disabled}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        props.disabled && styles.buttonDisabled,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{props.label}</Text>
    </Pressable>
  );
}

export function Chip(props: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={props.onPress}
      style={({ pressed }) => [styles.chip, props.selected && styles.chipSelected, pressed && styles.pressed]}
    >
      <Text style={[styles.chipText, props.selected && styles.chipTextSelected]}>{props.label}</Text>
    </Pressable>
  );
}

export function Card(props: { children: React.ReactNode; title?: string }) {
  return (
    <View style={styles.card}>
      {props.title ? <Text style={styles.cardTitle}>{props.title}</Text> : null}
      {props.children}
    </View>
  );
}

export function ProductImage(props: { barcode: string; size: number }) {
  const source = getProductImage(props.barcode);
  const box = { width: props.size, height: props.size };
  if (!source) {
    return (
      <View style={[styles.noImage, box]}>
        <Text style={styles.noImageText}>No picture</Text>
      </View>
    );
  }
  return <Image source={source} style={[styles.image, box]} resizeMode="contain" />;
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  buttonTextSecondary: {
    color: colors.text,
  },
  pressed: {
    opacity: 0.7,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontSize: 14,
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    gap: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  image: {
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  noImage: {
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noImageText: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
  },
});
