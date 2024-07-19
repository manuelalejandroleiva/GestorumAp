import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { Login } from '../screens/Login';
import Portrait from '../screens/Portrait/Portrait';

const Routes = () => {

    const Stack = createStackNavigator();
    return (
        <Stack.Navigator>
            <Stack.Screen
                name='Login'
                component={Login}
                options={{
                    headerShown:false
                }}
                
            />
             <Stack.Screen
                name='Start'
                component={Portrait}
                options={{
                    headerShown:false
                }}
                
            />


        </Stack.Navigator>
    )
}

export default Routes

const styles = StyleSheet.create({})