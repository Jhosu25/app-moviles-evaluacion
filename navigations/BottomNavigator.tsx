import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import Screen1 from "../screens/Screen1";
import Screen2 from "../screens/Screen2";
import Screen3 from "../screens/Screen3";
import Screen4 from "../screens/Screen4";

const Tab = createBottomTabNavigator()

function MyTabs (){
    return(
        <Tab.Navigator>
            <Tab.Screen name="Screen1" component={Screen1}></Tab.Screen>
            <Tab.Screen name="Screen2" component={Screen2}></Tab.Screen>
            <Tab.Screen name="Screen3" component={Screen3}></Tab.Screen>
            <Tab.Screen name="Screen4" component={Screen4}></Tab.Screen>
        </Tab.Navigator>
    )
}

export default function BottomTab() {
  return (
    <NavigationContainer>
        <MyTabs></MyTabs>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({})