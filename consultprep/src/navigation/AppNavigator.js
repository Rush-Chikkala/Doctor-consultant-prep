import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import AuthScreen from '../screens/AuthScreen';
import PatientProfileScreen from '../screens/PatientProfileScreen';
import SymptomsEntryScreen from '../screens/SymptomsEntryScreen';
import AIFollowUpScreen from '../screens/AIFollowUpScreen';
import UploadReportsScreen from '../screens/UploadReportsScreen';
import ConsultationSummaryScreen from '../screens/ConsultationSummaryScreen';
import SuggestedSpecialistScreen from '../screens/SuggestedSpecialistScreen';
import ShareSummaryScreen from '../screens/ShareSummaryScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="PatientProfile" component={PatientProfileScreen} />
        <Stack.Screen name="SymptomsEntry" component={SymptomsEntryScreen} />
        <Stack.Screen name="AIFollowUp" component={AIFollowUpScreen} />
        <Stack.Screen name="UploadReports" component={UploadReportsScreen} />
        <Stack.Screen name="ConsultationSummary" component={ConsultationSummaryScreen} />
        <Stack.Screen name="SuggestedSpecialist" component={SuggestedSpecialistScreen} />
        <Stack.Screen name="ShareSummary" component={ShareSummaryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
