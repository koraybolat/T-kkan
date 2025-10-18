import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/pages/Login';
import Home from './src/pages/Home';
import NotFound from './src/pages/NotFound';
import MarketsProductSelect from './src/pages/MarketsProductSelect';

// add Redux Provider
import { Provider as ReduxProvider } from 'react-redux';
import store from './src/store/store';

const Stack = createNativeStackNavigator();

export default function App() {
	return (
		<ReduxProvider store={store}>
			<NavigationContainer>
				<Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
					<Stack.Screen name="Login" component={Login} />
					<Stack.Screen name="Home" component={Home} />
					<Stack.Screen name="MarketsProductSelect" component={MarketsProductSelect} />
					<Stack.Screen name="NotFound" component={NotFound} />
				</Stack.Navigator>
			</NavigationContainer>
		</ReduxProvider>
	);
}
