import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { Login } from '../screens/Login';
import Portrait from '../screens/Portrait/Portrait';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { tw } from '../../lib';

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
import { useAppDispatch, useAppSelector } from '../Store/hooks';
import { RootState } from '../Store';
import { setRoute } from '../Store/Route.store';
import { resetUser } from '../Store/user.store';
import { navigates } from '@/RootNavigation';
import IncidenciasModify from '../screens/Incidencias/IncidenciasModify';
import IncidenciasAction from '../screens/Incidencias/IncidenciasAction';
import IncidenciasFotografia from '../screens/Incidencias/IncidenciasFotografia';
import Working from '../screens/Facial/Working';
import { resetToken } from '../Store/token.store';








const CustomDrawerContent = (props: any) => {

    const data = useAppSelector((state: RootState) => state.userSlice);
    const dispatch = useAppDispatch()

    const closeSession = async () => {
        await TokenService.removeToken();
        dispatch(resetUser());
        dispatch(resetToken())
        navigates('Login')
    };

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
                    source={{ uri: `https://${data.photo}` }}

                />

                <View style={tw`flex flex-row items-center justify-around `}>
                    <Text style={tw`font-bold text-lg uppercase mx-1 `}>Bienvenido: {data.fullname}</Text>

                </View>



                <Lines color='#B9B9B9' />

            </View>
            <View style={tw`flex items-start justify-start mx-4 pt-2`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Navegar</Text>
            </View>

            <DrawerItemList {...props} />
            {/* <View style={tw`flex items-start justify-start mx-4 mt-4`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Configuración general</Text>
                <Text style={tw` text-sm  pt-4`}>Tema oscuro</Text>


            </View> */}

            <View style={tw`flex items-start justify-start mx-4 mt-4 `}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Versión de app: V 2.5.2</Text>


                <TouchableOpacity onPress={() => closeSession()}>
                    <Text style={tw` text-sm text-[#005189]  pt-4`}>Cerrar sesión</Text>


                </TouchableOpacity>

            </View>

        </DrawerContentScrollView>
    );
};

const Routes = () => {

    // const Stack = createStackNavigator();

    const Drawer = createDrawerNavigator();
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.RouteSlice);

    const handleSetRoute = (name: string) => {

        if (!data.routes.length) {
            dispatch(
                setRoute({ routes: [name] }));
        } else {
            dispatch(
                setRoute({ routes: [...data.routes, name] }));
        }
    };

    return (
        <GestureHandlerRootView style={{ flex: 1 }} >
            <Drawer.Navigator initialRouteName="Login" screenOptions={{
                swipeEdgeWidth: 0,
            }} drawerContent={props => <CustomDrawerContent {...props} />} >



                <Drawer.Screen name="Inicio" component={Portrait} listeners={{
                    focus: () => handleSetRoute('Inicio')
                }}
                    options={{
                        headerShown: false,
                        swipeEnabled: false,

                    }} />
                <Drawer.Screen name="Enrolar empleados" component={Enrolar} listeners={{
                    focus: () => handleSetRoute('Enrolar empleados')
                }} options={{
                    headerShown: false
                }} />

                <Drawer.Screen name="Consultar Incidencias" component={IncidenciasPrincipal}
                    listeners={{
                        focus: () => handleSetRoute('Consultar Incidencias')
                    }}
                    options={{
                        headerShown: false
                    }} />


                <Drawer.Screen name="Modificar Incidencias" component={IncidenciasModify}
                    listeners={{
                        focus: () => handleSetRoute('Modificar Incidencias')
                    }}
                    options={{
                        headerShown: false
                    }} />
                <Drawer.Screen name="Estructura Documental" component={Documentacion}
                    listeners={{
                        focus: () => handleSetRoute('Estructura Documental')
                    }}
                    options={{
                        headerShown: false
                    }} />

                <Drawer.Screen name="DEmpleados" component={Documentaciontable}
                    listeners={{
                        focus: () => handleSetRoute('DEmpleados')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />


                <Drawer.Screen name="DFotografias" component={DocumentacionFotografia}

                    listeners={{
                        focus: () => handleSetRoute('DFotografias')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />

                {/* <Drawer.Screen name="Identificacion Facial" component={Facial}
                    listeners={{
                        focus: () => {
                            //temporary
                            // handleSetRoute('Working')
                            // navigates('Working', {
                            //     start: 'Inicio',
                            //     read: 'Inicio'
                            // })
                            handleSetRoute('Identificacion Facial')

                        }
                    }}
                    options={{
                        headerShown: false
                    }} /> */}
                <Drawer.Screen name="Login" component={Login} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' },
                    swipeEnabled: false

                }} />
                <Drawer.Screen name="code" component={Qrcode}
                    listeners={{
                        focus: () => handleSetRoute('code')
                    }}

                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />
                <Drawer.Screen name="Asistencia" component={Asistencia}
                    listeners={{
                        focus: () => handleSetRoute('Asistencia')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />
                <Drawer.Screen name="Signature" component={Signatures}
                    listeners={{
                        focus: () => handleSetRoute('Signature')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />
                <Drawer.Screen name="IncidenciasScroll" component={IncidenciasScroll}
                    listeners={{
                        focus: () => handleSetRoute('IncidenciasScroll')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />

                <Drawer.Screen name="IncidenciasAction" component={IncidenciasAction}
                    listeners={{
                        focus: () => handleSetRoute('IncidenciasAction')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />

                <Drawer.Screen name="Incidenciass" component={Incidencias}
                    listeners={{
                        focus: () => handleSetRoute('Incidenciass')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />


                <Drawer.Screen name="IncidenciaFotografia" component={IncidenciasFotografia}
                    listeners={{
                        focus: () => handleSetRoute('IncidenciaFotografia')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />

                <Drawer.Screen name="FacialCamera" component={FacialCamera}
                    listeners={{
                        focus: () => handleSetRoute('FacialCamera')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />

                <Drawer.Screen name="ForgotPassword" component={Password}
                    listeners={{
                        focus: () => handleSetRoute('ForgotPassword')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />


                <Drawer.Screen name="Working" component={Working}
                    listeners={{
                        focus: () => handleSetRoute('Working')
                    }}
                    options={{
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
