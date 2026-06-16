import React from 'react';
import {Platform, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors, platformBottomInset, spacing} from '../theme';
import type {TabKey} from './types';

type BottomNavProps = {
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
};

const tabs: {key: TabKey; icon: string; label: string}[] = [
  {key: 'home', icon: '🏨', label: 'Guide'},
  {key: 'events', icon: '📅', label: 'Events'},
  {key: 'cafe', icon: '🍽️', label: 'Dining'},
  {key: 'attractions', icon: '🧭', label: 'Attractions'},
  {key: 'tools', icon: '🧳', label: 'Tools'},
];

export function BottomNav({activeTab, onChangeTab}: BottomNavProps): React.JSX.Element {
  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <View style={styles.bar}>
        {tabs.map(tab => {
          const active = tab.key === activeTab;

          return (
            <TouchableOpacity
              accessibilityLabel={tab.label}
              activeOpacity={0.78}
              key={tab.key}
              onPress={() => onChangeTab(tab.key)}
              style={styles.item}>
              <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                <Text style={[styles.icon, active && styles.iconActive]}>{tab.icon}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    bottom: platformBottomInset,
    left: 16,
    position: 'absolute',
    right: 16,
  },
  bar: {
    alignItems: 'center',
    backgroundColor: 'rgba(22,72,147,0.98)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    height: spacing.navHeight,
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: Platform.OS === 'ios' ? 8 : 3},
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
    justifyContent: 'center',
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 19,
    height: 38,
    justifyContent: 'center',
    width: 42,
  },
  iconWrapActive: {
    backgroundColor: 'rgba(255,216,0,0.2)',
    borderColor: colors.yellow,
    borderWidth: 1,
  },
  icon: {
    fontSize: 22,
    lineHeight: 28,
  },
  iconActive: {
    transform: [{scale: 1.06}],
  },
});
