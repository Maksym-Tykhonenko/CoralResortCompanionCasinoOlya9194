import React, {useEffect, useMemo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {
  TravelChecklistState,
  clearMeetingPoint,
  getMeetingPoint,
  getTravelChecklist,
  setMeetingPoint,
  setTravelChecklist,
} from '../storage/appStorage';
import {colors} from '../theme';

const checklist = [
  {
    id: 'passport',
    title: 'Keep ID or passport ready',
    detail: 'Useful for casino access, age checks, and hotel services.',
  },
  {
    id: 'event',
    title: 'Choose an evening event',
    detail: 'Save interesting resort events before planning dinner.',
  },
  {
    id: 'dining',
    title: 'Review dining styles',
    detail: 'Pick seafood, steakhouse, desserts, cafe drinks, or lounge snacks.',
  },
  {
    id: 'map',
    title: 'Check nearby attractions',
    detail: 'Use the attraction map before leaving the resort area.',
  },
  {
    id: 'sunset',
    title: 'Plan a sunset stop',
    detail: 'Beach, pier, lookout, and promenade views are strongest in the evening.',
  },
];

const meetingPoints = [
  {
    id: 'lobby-fountain',
    title: 'Lobby Fountain',
    detail: 'Easy indoor meeting point near reception and lounge access.',
  },
  {
    id: 'coral-beach-stage',
    title: 'Coral Beach Stage',
    detail: 'Best for beach events, sunset plans, and group meetups.',
  },
  {
    id: 'ocean-breeze-lounge',
    title: 'Ocean Breeze Lounge',
    detail: 'Comfortable place to meet before dinner or cocktails.',
  },
  {
    id: 'south-beach-cove',
    title: 'South Beach Cove',
    detail: 'Useful for bonfire nights, walks, and coastal photos.',
  },
];

export function TravelToolsScreen(): React.JSX.Element {
  const [checks, setChecks] = useState<TravelChecklistState>({});
  const [selectedPoint, setSelectedPoint] = useState<string | null>(null);
  const completedCount = useMemo(
    () => checklist.filter(item => checks[item.id]).length,
    [checks],
  );
  const activeMeetingPoint = meetingPoints.find(point => point.id === selectedPoint);

  useEffect(() => {
    getTravelChecklist().then(setChecks);
    getMeetingPoint().then(setSelectedPoint);
  }, []);

  const toggleCheck = (id: string) => {
    const nextChecks = {...checks, [id]: !checks[id]};
    setChecks(nextChecks);
    setTravelChecklist(nextChecks).catch(() => undefined);
  };

  const savePoint = (id: string) => {
    setSelectedPoint(id);
    setMeetingPoint(id).catch(() => undefined);
  };

  const clearPoint = () => {
    setSelectedPoint(null);
    clearMeetingPoint().catch(() => undefined);
  };

  return (
    <Screen>
      <AppHeader title="Travel Tools" />
      <InfoCard style={styles.progressCard}>
        <Text style={styles.progressNumber}>
          {completedCount}/{checklist.length}
        </Text>
        <View style={styles.progressCopy}>
          <Text style={styles.progressTitle}>Trip checklist</Text>
          <Text style={styles.progressText}>
            Mark the planning steps you want to keep ready during the stay.
          </Text>
        </View>
      </InfoCard>

      {checklist.map(item => {
        const checked = Boolean(checks[item.id]);

        return (
          <TouchableOpacity
            activeOpacity={0.82}
            key={item.id}
            onPress={() => toggleCheck(item.id)}>
            <InfoCard style={[styles.checkCard, checked && styles.checkCardActive]}>
              <View style={[styles.checkBox, checked && styles.checkBoxActive]}>
                <Text style={styles.checkMark}>{checked ? '✓' : ''}</Text>
              </View>
              <View style={styles.checkCopy}>
                <Text style={styles.checkTitle}>{item.title}</Text>
                <Text style={styles.checkDetail}>{item.detail}</Text>
              </View>
            </InfoCard>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.sectionTitle}>Saved meeting point</Text>
      {activeMeetingPoint ? (
        <InfoCard style={styles.savedPoint}>
          <Text style={styles.savedLabel}>Current point</Text>
          <Text style={styles.savedTitle}>{activeMeetingPoint.title}</Text>
          <Text style={styles.savedDetail}>{activeMeetingPoint.detail}</Text>
          <PrimaryButton
            outline
            title="Clear Saved Point"
            onPress={clearPoint}
            style={styles.clearButton}
          />
        </InfoCard>
      ) : (
        <Text style={styles.sectionIntro}>
          Save one easy landmark so your group has a clear place to meet.
        </Text>
      )}

      {meetingPoints.map(point => {
        const selected = point.id === selectedPoint;

        return (
          <TouchableOpacity
            activeOpacity={0.82}
            key={point.id}
            onPress={() => savePoint(point.id)}>
            <InfoCard style={[styles.pointCard, selected && styles.pointCardActive]}>
              <Text style={styles.pointTitle}>{point.title}</Text>
              <Text style={styles.pointDetail}>{point.detail}</Text>
              <Text style={styles.pointAction}>{selected ? 'Saved' : 'Tap to save'}</Text>
            </InfoCard>
          </TouchableOpacity>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  progressNumber: {
    color: colors.yellow,
    fontSize: 30,
    fontWeight: '900',
    minWidth: 70,
    textAlign: 'center',
  },
  progressCopy: {
    flex: 1,
  },
  progressTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 0,
  },
  progressText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  checkCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  checkCardActive: {
    borderColor: colors.yellow,
  },
  checkBox: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  checkBoxActive: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  checkMark: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 24,
  },
  checkCopy: {
    flex: 1,
  },
  checkTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  checkDetail: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 26,
  },
  sectionIntro: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  savedPoint: {
    marginTop: 12,
  },
  savedLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  savedTitle: {
    color: colors.yellow,
    fontSize: 21,
    fontWeight: '900',
    marginTop: 6,
  },
  savedDetail: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
  clearButton: {
    marginTop: 14,
  },
  pointCard: {
    marginTop: 12,
  },
  pointCardActive: {
    borderColor: colors.yellow,
  },
  pointTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
  },
  pointDetail: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
  pointAction: {
    color: colors.yellow,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 9,
  },
});
