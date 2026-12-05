// product screen: picture, price and nutrition

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Card, ProductImage } from '../../components/ui';
import { CATEGORY_LABELS, findProduct, per100g, Product } from '../../products';
import { colors } from '../../theme';

export default function ProductScreen() {
  const params = useLocalSearchParams<{ barcode: string }>();
  const barcode = Array.isArray(params.barcode) ? params.barcode[0] : params.barcode;
  const product = barcode ? findProduct(barcode) : undefined;
  const router = useRouter();

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>We don't have this product yet</Text>
        <Text style={styles.muted}>Barcode {barcode}</Text>
        <Button label="Back" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
      <ProductHeader product={product} />
      <NutritionCard product={product} />
    </ScrollView>
  );
}

function ProductHeader({ product }: { product: Product }) {
  const tags = [
    product.category ? CATEGORY_LABELS[product.category] : 'No category yet',
    product.weightG !== null ? `${product.weightG} g` : null,
    product.priceBaht !== null ? `฿${product.priceBaht}` : 'No price yet',
  ].filter((t): t is string => t !== null);

  return (
    <Card>
      <View style={styles.imageWrap}>
        <ProductImage barcode={product.barcode} size={220} />
      </View>
      <Text style={styles.name}>{product.name}</Text>
      <View style={styles.tagRow}>
        {tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.small}>Barcode {product.barcode}</Text>
    </Card>
  );
}

const NUTRITION_ROWS: { label: string; unit: string; key: keyof Product; decimals: number }[] = [
  { label: 'Calories', unit: 'kcal', key: 'kcal', decimals: 0 },
  { label: 'Protein', unit: 'g', key: 'proteinG', decimals: 1 },
  { label: 'Fat', unit: 'g', key: 'fatG', decimals: 1 },
  { label: 'Carbohydrate', unit: 'g', key: 'carbsG', decimals: 1 },
  { label: 'Sugar', unit: 'g', key: 'sugarG', decimals: 1 },
  { label: 'Sodium', unit: 'mg', key: 'sodiumMg', decimals: 0 },
];

function NutritionCard({ product }: { product: Product }) {
  return (
    <Card title="Nutrition">
      <View style={styles.tableRow}>
        <Text style={[styles.tableLabel, styles.tableHead]} />
        <Text style={[styles.tableCell, styles.tableHead]}>Whole pack</Text>
        <Text style={[styles.tableCell, styles.tableHead]}>Per 100 g</Text>
      </View>
      {NUTRITION_ROWS.map((row) => {
        const value = product[row.key] as number | null;
        const per100 = per100g(value, product);
        return (
          <View key={row.key} style={styles.tableRow}>
            <Text style={styles.tableLabel}>{row.label}</Text>
            <Text style={styles.tableCell}>{value === null ? '–' : `${value} ${row.unit}`}</Text>
            <Text style={styles.tableCell}>
              {per100 === null ? '–' : `${per100.toFixed(row.decimals)} ${row.unit}`}
            </Text>
          </View>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  imageWrap: {
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  muted: {
    color: colors.muted,
    fontSize: 15,
  },
  small: {
    color: colors.muted,
    fontSize: 13,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  tableHead: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  tableLabel: {
    flex: 1.2,
    color: colors.text,
    fontSize: 15,
  },
  tableCell: {
    flex: 1,
    textAlign: 'right',
    color: colors.text,
    fontSize: 15,
    fontVariant: ['tabular-nums'],
  },
});
