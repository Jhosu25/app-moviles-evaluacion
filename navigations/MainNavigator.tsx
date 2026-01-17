import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";
import Screen1 from "../screens/Screen1";
import Screen2 from "../screens/Screen2";
import Screen3 from "../screens/Screen3";
import Screen4 from "../screens/Screen4";

const Stack = createStackNavigator ()

function MyStack(){
    return(
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name="Home" component={WelcomeScreen}></Stack.Screen>
            <Stack.Screen name="Screen1" component={Screen1}></Stack.Screen>
            <Stack.Screen name="Screen2" component={Screen2}></Stack.Screen>
            <Stack.Screen name="Screen3" component={Screen3}></Stack.Screen>
            <Stack.Screen name="Screen4" component={Screen4}></Stack.Screen>
        </Stack.Navigator>
    )
}

export default function MainNav() {
  return (
    <NavigationContainer>
        <MyStack></MyStack>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({})