import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { Login } from '../screens/Login';
import Portrait from '../screens/Portrait/Portrait';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { Lines } from '../Icons/Line';
import { Pencil } from '../Icons/Pencil';
import { Collapse } from '../Icons';


const CustomDrawerContent = (props: any) => {
    return (
        <DrawerContentScrollView {...props}>
            <View style={tw`flex w-full flex-row items-center justify-between `}>
                <Text style={tw`font-bold text-lg uppercase mx-3 `}>Menú</Text>
                <View style={tw`mx-2`}>
                    <Collapse color='black' />
                </View>

            </View>

            <View style={tw`flex w-full items-center justify-between mt-8`}>
                <Avatar
                    size={20}
                    rounded
                    containerStyle={[tw`w-[114px] h-[114px] pb-4 `, { zIndex: 15 }]}
                    source={require('@/assets/img/profilePicture.png')}

                />
                <TouchableOpacity style={[tw` flex w-full items-center justify-end bottom-10 left-6 `, { zIndex: 18 }]}>
                    <Pencil />

                </TouchableOpacity>
                <View style={tw`flex flex-row items-center justify-around `}>
                    <Text style={tw`font-bold text-lg uppercase mx-1 `}>padilla solís</Text>
                    <Text style={tw`font-semibold text-sm uppercase pt-1 `}>luis ernesto</Text>
                </View>
                <Text style={tw`font-semibold text-lg uppercase mx-1 `}>ALEPONCE</Text>


                <Lines color='#B9B9B9' />

            </View>
            <View style={tw`flex items-start justify-start mx-4 pt-2`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Navegar</Text>
            </View>

            <DrawerItemList {...props} />
            <View style={tw`flex items-start justify-start mx-4 pt-4`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Configuración general</Text>
                <Text style={tw` text-sm  pt-4`}>Tema oscuro</Text>


            </View>

            <View style={tw`flex items-start justify-start mx-4 pt-6`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Versión de app: V 2.5.2</Text>

                <Text style={tw` text-sm text-[#005189]  pt-4`}>Cerrar sesión</Text>
            </View>

        </DrawerContentScrollView>
    );
};

const Routes = () => {

    // const Stack = createStackNavigator();

    const Drawer = createDrawerNavigator();
    return (
        <GestureHandlerRootView style={{ flex: 1 }} >
            <Drawer.Navigator initialRouteName="Inicio" drawerContent={props => <CustomDrawerContent {...props} />} >

                <Drawer.Screen name="Inicio" component={Login} options={{
                    headerShown: false
                }} />
                <Drawer.Screen name="Enrolar empleados" component={Portrait} options={{
                    headerShown: false
                }} />

                <Drawer.Screen name="Incidencias" component={Portrait} options={{
                    headerShown: false
                }} />
                <Drawer.Screen name="Documentación" component={Portrait} options={{
                    headerShown: false
                }} />
                <Drawer.Screen name="Registro facial" component={Portrait} options={{
                    headerShown: false
                }} />


            </Drawer.Navigator>
        </GestureHandlerRootView>


        // <Stack.Navigator>
        //     <Stack.Screen
        //         name='Login'
        //         component={Login}
        //         options={{
        //             headerShown:false
        //         }}

        //     />
        //      <Stack.Screen
        //         name='Start'
        //         component={Portrait}
        //         options={{
        //             headerShown:false
        //         }}

        //     />


        // </Stack.Navigator >
    )
}

export default Routes

const styles = StyleSheet.create({})