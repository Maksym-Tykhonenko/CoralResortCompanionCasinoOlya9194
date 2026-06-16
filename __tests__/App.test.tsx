import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.useFakeTimers();

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

jest.mock('react-native-maps', () => {
  const ReactLocal = require('react');
  const {View} = require('react-native');

  function MapView(props: Record<string, unknown>) {
    return ReactLocal.createElement(View, props);
  }

  function Marker(props: Record<string, unknown>) {
    return ReactLocal.createElement(View, props);
  }

  return {
    __esModule: true,
    default: MapView,
    Marker,
  };
});

test('renders correctly', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });

  await ReactTestRenderer.act(() => {
    renderer?.unmount();
  });
});
