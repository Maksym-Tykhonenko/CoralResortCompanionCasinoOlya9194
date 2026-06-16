import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import {TravelToolsScreen} from '../src/screens/TravelToolsScreen';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

const storageGetItem = AsyncStorage.getItem as jest.Mock;
const storageRemoveItem = AsyncStorage.removeItem as jest.Mock;

test('clears a saved meeting point from the travel tools screen', async () => {
  storageGetItem.mockImplementation((key: string) => {
    if (key === 'coral:meeting-point') {
      return Promise.resolve(JSON.stringify('lobby-fountain'));
    }

    if (key === 'coral:travel-checklist') {
      return Promise.resolve(JSON.stringify({passport: true}));
    }

    return Promise.resolve(null);
  });

  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<TravelToolsScreen />);
  });

  await ReactTestRenderer.act(async () => {
    await Promise.resolve();
  });

  const root = renderer!.root;

  expect(root.findByProps({title: 'Clear Saved Point'})).toBeTruthy();

  await ReactTestRenderer.act(async () => {
    root.findByProps({title: 'Clear Saved Point'}).props.onPress();
    await Promise.resolve();
  });

  expect(storageRemoveItem).toHaveBeenCalledWith('coral:meeting-point');
  expect(root.findAllByProps({title: 'Clear Saved Point'})).toHaveLength(0);
  expect(
    root.findByProps({
      children: 'Save one easy landmark so your group has a clear place to meet.',
    }),
  ).toBeTruthy();
});
