// Entry for Expo / react-native-web — register the root App for web and native.
import { registerRootComponent } from 'expo';
import React from 'react';
import App from '../App';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';
import store from './store/store';

function Root() {
  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <PaperProvider>
          <App />
        </PaperProvider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
}

// Register the root component (works for native and web with expo/react-native-web)
registerRootComponent(Root);