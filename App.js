import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";

import HomeScreen from "./screens/HomeScreen";
import IndividualScreen from "./screens/IndividualScreen";
import OrganizationScreen from "./screens/OrganizationScreen";
import OurMissionScreen from "./screens/OurMissionScreen";
import HowItWorksScreen from "./screens/HowItWorksScreen";
import GetInspiredScreen from "./screens/GetInspiredScreen";

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Drawer with 3 pages
function HomeDrawer() {
  return (
    <Drawer.Navigator initialRouteName="HomeMain">
      <Drawer.Screen name="HomeMain" component={HomeScreen} options={{ title: "Home" }} />
      <Drawer.Screen name="Our Mission" component={OurMissionScreen} />
      <Drawer.Screen name="How It Works" component={HowItWorksScreen} />
      <Drawer.Screen name="Get Inspired" component={GetInspiredScreen} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {/* Home contains drawer */}
        <Stack.Screen name="HomeDrawer" component={HomeDrawer} options={{ headerShown: false }} />
        <Stack.Screen name="Individual" component={IndividualScreen} />
        <Stack.Screen name="Organization" component={OrganizationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
