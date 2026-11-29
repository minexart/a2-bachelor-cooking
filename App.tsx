import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

//import all 4 screens and shared theme colours
import AboutScreen from "./src/screens/AboutScreen";
import HomeScreen from "./src/screens/HomeScreen";
import RecipeDetailsScreen from "./src/screens/RecipeDetailsScreen";
import RecipeListScreen from "./src/screens/RecipeListScreen";
import { COLORS } from "./src/styles/theme";

//create a stack navigator (pushes new screens on top and pops back)
const Stack = createNativeStackNavigator();

/**
 * Root entry component for the Bachelor Cooking app.
 * Sets up a React Navigation native stack with all 4 screens
 * and shares one consistent header style across the app.
 */
export default function App() {
  return (
    //NavigationContainer manages the app's navigation state
    <NavigationContainer>
      {/* Stack.Navigator holds all 4 screens; screenOptions applies one consistent header style */}
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: "white",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Bachelor Cooking" }}
        />

        <Stack.Screen
          name="RecipeList"
          component={RecipeListScreen}
          options={{ title: "Recipes" }}
        />
        <Stack.Screen
          name="RecipeDetails"
          component={RecipeDetailsScreen}
          options={{ title: "Recipe Details" }}
        />

        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: "About Us" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
