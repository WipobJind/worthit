// list of every product we have, for testing without the real package

import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ProductImage } from '../components/ui';
import { CATEGORY_LABELS, Category, Product, useProducts } from '../products';
import { colors } from '../theme';

const ORDER: Category[] = ['ready-to-eat', 'frozen', 'drink'];

export default function ProductsScreen() {
  const router = useRouter();
  const { products, source } = useProducts();

  const sections = ORDER.map((category) => ({
    title: CATEGORY_LABELS[category],
    data: products.filter((p) => p.category === category),
  }));
  const noCategory = products.filter((p) => !p.category);
  if (noCategory.length > 0) sections.push({ title: 'No category yet', data: noCategory });

  return (
    <SectionList
      sections={sections.filter((s) => s.data.length > 0)}
      keyExtractor={(item) => item.barcode}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <Text style={styles.source}>
          {source === 'supabase' ? 'Products from the online database' : 'Products built into the app (offline copy)'}
        </Text>
      }
      renderSectionHeader={({ section }) => (
        <Text style={styles.sectionTitle}>
          {section.title} ({section.data.length})
        </Text>
      )}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => router.push(`/product/${item.barcode}`)}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <ProductImage barcode={item.barcode} size={56} />
          <View style={styles.flex}>
            <Text style={styles.name} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.small}>{details(item)}</Text>
          </View>
        </Pressable>
      )}
    />
  );
}

function details(p: Product): string {
  return [
    p.priceBaht !== null ? `฿${p.priceBaht}` : null,
    p.weightG !== null ? `${p.weightG} g` : null,
    p.kcal !== null ? `${p.kcal} kcal` : null,
    p.proteinG !== null ? `${p.proteinG} g protein` : null,
  ]
    .filter(Boolean)
    .join(' · ');
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 8,
  },
  source: {
    fontSize: 13,
    color: colors.muted,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.muted,
    marginTop: 12,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 10,
  },
  pressed: {
    opacity: 0.6,
  },
  flex: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
  },
  small: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
});
