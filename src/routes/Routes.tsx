import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useMemo } from 'react'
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
import { Home } from '../Icons/Home';
import Incidencias from '../screens/Incidencias/Incidencias';


import Enrolar from '../screens/EnrolarEmpleados/Enrolar';
import Signature from '../screens/Asistencia/Signature';
import Signatures from '../screens/Asistencia/Signature';
import IncidenciasPrincipal from '../screens/Incidencias/IncidenciasPrincipal';
import IncidenciasScroll from '../screens/Incidencias/IncidenciasScroll';
import Documentacion from '../screens/Documentacion/Documentacion';
import Documentaciontable from '../screens/Documentacion/Documentaciontable';
import DocumentacionFotografia from '../screens/Documentacion/DocumentacionFotografia';
import { Qrcode } from '../screens/QrCode/QrCode';
import Facial from '../screens/Facial/Facial';
import FacialCamera from '../screens/Facial/FacialCamera';
import Password from '../screens/Login/Password';
import Asistencia from '../screens/Asistencia/Asistencia';

import TokenService from "@/src/Services/token.service";
import { useAppSelector } from '../Store/hooks';
import { RootState } from '../Store';






const CustomDrawerContent = (props: any) => { 

    const data = useAppSelector((state: RootState) => state.userSlice);
    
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
                    source={ { uri: `https://${data.photo}`}}

                />
                <TouchableOpacity style={[tw` flex w-full items-center justify-end bottom-10 left-6 `, { zIndex: 18 }]}>
                    <Pencil />

                </TouchableOpacity>
                <View style={tw`flex flex-row items-center justify-around `}>
                    <Text style={tw`font-bold text-lg uppercase mx-1 `}>Bienvenido: {data.fullname}</Text>
                    
                </View>
                


                <Lines color='#B9B9B9' />

            </View>
            <View style={tw`flex items-start justify-start mx-4 pt-2`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Navegar</Text>
            </View>

            <DrawerItemList {...props} />
            <View style={tw`flex items-start justify-start mx-4 mt-4`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Configuración general</Text>
                <Text style={tw` text-sm  pt-4`}>Tema oscuro</Text>


            </View>

            <View style={tw`flex items-start justify-start mx-4 mt-4 `}>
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
            <Drawer.Navigator initialRouteName="Login" screenOptions={{
                swipeEdgeWidth: 0,
            }} drawerContent={props => <CustomDrawerContent {...props} />} >



                <Drawer.Screen name="Inicio" component={Portrait} options={{
                    headerShown: false,
                    swipeEnabled: false,
                    

                }} />
                <Drawer.Screen name="Enrolar empleados" component={Enrolar} options={{
                    headerShown: false
                }} />

                <Drawer.Screen name="Incidencias" component={IncidenciasPrincipal} options={{
                    headerShown: false
                }} />
                <Drawer.Screen name="Documentación" component={Documentacion} options={{
                    headerShown: false
                }} />

                <Drawer.Screen name="DEmpleados" component={Documentaciontable} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />


                <Drawer.Screen name="DFotografias" component={DocumentacionFotografia} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />

                <Drawer.Screen name="Registro facial" component={Facial} options={{
                    headerShown: false
                }} />
                <Drawer.Screen name="Login" component={Login} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' },
                    swipeEnabled: false

                }} />
                <Drawer.Screen name="code" component={Qrcode} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />
                <Drawer.Screen name="Asistencia" component={Asistencia} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />
                <Drawer.Screen name="Signature" component={Signatures} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />
                <Drawer.Screen name="IncidenciasScroll" component={IncidenciasScroll} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />
                <Drawer.Screen name="Incidenciass" component={Incidencias} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />

                <Drawer.Screen name="FacialCamera" component={FacialCamera} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />

                <Drawer.Screen name="ForgotPassword" component={Password} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' }

                }} />


            </Drawer.Navigator>
        </GestureHandlerRootView>



    )
}

export default Routes

const styles = StyleSheet.create({})