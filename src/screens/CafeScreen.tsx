import React, {useMemo, useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {Screen} from '../components/Screen';
import {
  MenuCategory,
  categoryProfiles,
  menuCategories,
  menuItems,
} from '../data/menu';
import {colors} from '../theme';

export function CafeScreen(): React.JSX.Element {
  const [category, setCategory] = useState<MenuCategory>('Starters');
  const filteredItems = useMemo(
    () => menuItems.filter(item => item.category === category),
    [category],
  );

  return (
    <Screen>
      <AppHeader title="Dining Guide" />
      <InfoCard style={styles.introCard}>
        <Text style={styles.introTitle}>Food styles at Coral Resort</Text>
        <Text style={styles.introText}>
          Browse examples of dishes, ingredients, and drink styles tourists can expect around the
          resort restaurants, cafe spaces, and lounges.
        </Text>
      </InfoCard>

      <ScrollView
        contentContainerStyle={styles.categoryList}
        horizontal
        showsHorizontalScrollIndicator={false}>
        {menuCategories.map(item => {
          const selected = item === category;

          return (
            <TouchableOpacity
              activeOpacity={0.78}
              key={item}
              onPress={() => setCategory(item)}
              style={[styles.categoryChip, selected && styles.categoryChipActive]}>
              <Text style={[styles.categoryText, selected && styles.categoryTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.categoryProfile}>{categoryProfiles[category]}</Text>

      {filteredItems.map(item => (
        <InfoCard key={item.id} style={styles.menuCard}>
          <Image source={item.image} style={styles.menuImage} resizeMode="cover" />
          <View style={styles.menuCopy}>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.label}>Main characteristics</Text>
            <Text style={styles.ingredients}>{item.ingredients.join(', ')}</Text>
          </View>
        </InfoCard>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  introCard: {
    marginBottom: 16,
  },
  introTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 0,
  },
  introText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  categoryList: {
    gap: 10,
    paddingBottom: 14,
  },
  categoryChip: {
    backgroundColor: colors.card,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  categoryChipActive: {
    backgroundColor: colors.blue,
  },
  categoryText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: colors.text,
  },
  categoryProfile: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
  },
  menuCard: {
    marginBottom: 14,
  },
  menuImage: {
    borderRadius: 7,
    height: 190,
    width: '100%',
  },
  menuCopy: {
    marginTop: 12,
  },
  menuTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
  },
  label: {
    color: colors.yellow,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 10,
  },
  ingredients: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 5,
  },
});
