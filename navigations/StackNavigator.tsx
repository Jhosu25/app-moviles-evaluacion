import { createStackNavigator} from '@react-navigation/stack';
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import WelcomeScreen from '../screens/WelcomeScreen';
import { NavigationContainer } from '@react-navigation/native';


const Stack = createStackNavigator()

function MyStack(){
    return(
        <Stack.Navigator>
            <Stack.Screen name='Welcome' component={WelcomeScreen}></Stack.Screen>
        </Stack.Navigator>
    )
}


export default function StackNav() {
  return (
    <NavigationContainer>
        <MyStack></MyStack>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({})