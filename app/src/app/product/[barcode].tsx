// product screen: picture, nutrition, price, and how it ranks against similar products

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Card, Chip, ProductImage } from '../../components/ui';
import { usePreferences } from '../../preferences';
import { CATEGORY_LABELS, findProduct, per100g, Product, productsInCategory, useProducts } from '../../products';
import {
  Choice,
  formatRankValue,
  MAX_WEIGHT,
  PREFERENCE_IDS,
  PREFERENCES,
  rankProducts,
} from '../../ranking';
import { colors } from '../../theme';

export default function ProductScreen() {
  useProducts(); // redraw when the latest products arrive from Supabase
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
      <PreferenceCard />
      <RankingCard product={product} />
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

function PreferenceCard() {
  const { choice, setChoice, weights, setWeight } = usePreferences();
  const choices: Choice[] = [...PREFERENCE_IDS, 'custom'];

  return (
    <Card title="What matters to you?">
      <View style={styles.chipRow}>
        {choices.map((c) => (
          <Chip
            key={c}
            label={c === 'custom' ? 'Custom priorities' : PREFERENCES[c].label}
            selected={choice === c}
            onPress={() => setChoice(c)}
          />
        ))}
      </View>

      {choice === 'custom' ? (
        <View style={styles.weights}>
          <Text style={styles.small}>How much does each one matter? 0 = not at all, {MAX_WEIGHT} = a lot.</Text>
          {PREFERENCE_IDS.map((id) => (
            <View key={id} style={styles.weightRow}>
              <Text style={styles.weightLabel}>{PREFERENCES[id].label}</Text>
              <Pressable style={styles.stepButton} onPress={() => setWeight(id, weights[id] - 1)}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.weightValue}>{weights[id]}</Text>
              <Pressable style={styles.stepButton} onPress={() => setWeight(id, weights[id] + 1)}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

function RankingCard({ product }: { product: Product }) {
  const { choice, weights } = usePreferences();
  const router = useRouter();

  if (!product.category) {
    return (
      <Card title="Ranking">
        <Text style={styles.muted}>This product has no category yet, so we can't compare it with others.</Text>
      </Card>
    );
  }

  const categoryLabel = CATEGORY_LABELS[product.category].toLowerCase();
  const ranking = rankProducts(productsInCategory(product.category), choice, weights);
  const mine = ranking.items.find((item) => item.product.barcode === product.barcode);
  const choiceLabel = choice === 'custom' ? 'your custom priorities' : PREFERENCES[choice].label.toLowerCase();

  let summary;
  if (choice === 'custom' && ranking.items.length === 0 && ranking.notRanked.length === 0) {
    summary = <Text style={styles.muted}>Give at least one priority a number above 0.</Text>;
  } else if (!mine) {
    summary = (
      <Text style={styles.muted}>
        We can't rank this product for {choiceLabel} because some of its data is missing.
      </Text>
    );
  } else {
    summary = (
      <View style={styles.summary}>
        <Text style={styles.bigRank}>#{mine.rank}</Text>
        <View style={styles.flex}>
          <Text style={styles.summaryText}>
            of {ranking.items.length} {categoryLabel} products for {choiceLabel}
          </Text>
          <Text style={styles.small}>{formatRankValue(choice, mine.value)}</Text>
        </View>
      </View>
    );
  }

  return (
    <Card title="How it ranks">
      {summary}

      {ranking.items.map((item) => {
        const isThis = item.product.barcode === product.barcode;
        return (
          <Pressable
            key={item.product.barcode}
            disabled={isThis}
            onPress={() => router.push(`/product/${item.product.barcode}`)}
            style={({ pressed }) => [styles.rankRow, isThis && styles.rankRowThis, pressed && styles.pressed]}
          >
            <Text style={styles.rankNumber}>{item.rank}</Text>
            <ProductImage barcode={item.product.barcode} size={44} />
            <View style={styles.flex}>
              <Text style={styles.rankName} numberOfLines={2}>
                {item.product.name}
              </Text>
              <Text style={styles.small}>{formatRankValue(choice, item.value)}</Text>
            </View>
          </Pressable>
        );
      })}

      {ranking.notRanked.length > 0 ? (
        <Text style={styles.small}>
          Not ranked because of missing data: {ranking.notRanked.map((p) => p.name).join(', ')}
        </Text>
      ) : null}

      <Text style={styles.small}>
        {choice === 'custom'
          ? `Compared with other ${categoryLabel} products. Each priority is scaled from 0 (worst) to 1 (best) among these products, then averaged with your numbers. Score is out of 100.`
          : choice === 'proteinPerBaht'
            ? `Compared with other ${categoryLabel} products: grams of protein in the pack divided by the price.`
            : `Compared with other ${categoryLabel} products, per 100 g.`}
      </Text>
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  weights: {
    gap: 8,
    marginTop: 4,
  },
  weightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  weightLabel: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  stepButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: '600',
  },
  weightValue: {
    width: 20,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: 12,
  },
  bigRank: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.primary,
  },
  summaryText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
  },
  flex: {
    flex: 1,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 8,
    borderRadius: 10,
  },
  rankRowThis: {
    backgroundColor: colors.primaryLight,
  },
  rankNumber: {
    width: 22,
    textAlign: 'center',
    fontWeight: '700',
    color: colors.muted,
  },
  rankName: {
    fontSize: 14,
    color: colors.text,
  },
  pressed: {
    opacity: 0.6,
  },
});
