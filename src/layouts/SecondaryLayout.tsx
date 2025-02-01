import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { ReactNode, useState } from 'react'
import { tw } from '@/lib'
import { colorpallet } from '../color/color'
import { ArrowBack, Collapse } from '../Icons'
import { Image } from 'react-native'
import Animate from '../components/Animation/Animate'
import { handleGoBack, navigates } from '@/RootNavigation'
import { DrawerActions, useNavigation, useRoute } from '@react-navigation/native'
import { CustomDropdown as Dropdown } from '../components/Common/Dropdown'
import TextInput from '../components/Common/TextInput'
import Lupa from '../Icons/Lupa'
import { useAppDispatch, useAppSelector } from '../Store/hooks'
import { RootState } from '../Store'
import { setIncidenciaList } from '../Store/IncidenciaList.store'
import { resetDocumentacion } from '../Store/documentacion.store'
import { resetScanneds, setScanneds } from '../Store/access.store'


interface Props {
    children: ReactNode,
    text?: string
    drop?: boolean,
    inputText?: boolean,
    trust?: boolean,
    incidencia?: boolean

}

const SecondaryLayout = ({ children, text, drop = false, inputText = false, trust = false, incidencia = false }: Props) => {



    const navigation = useNavigation(); // Initialize navigation object
    const dispatch = useAppDispatch()
    const route = useRoute()
    const data = useAppSelector((state: RootState) => state.RouteSlice);
    const toggleDrawers = () => {
        navigation.dispatch(DrawerActions.toggleDrawer());
    };

    const searchUnits = (e: string) => {
        dispatch(setIncidenciaList({ search: e }))

    }


    const searchEmpleados = (e: string) => {
        dispatch(setIncidenciaList({ empleadossearch: e }))

    }

    const searchDocumentacion = (e: string) => {
        dispatch(setIncidenciaList({ documentaciono: e }))
    }

    const searchEmpleadoIncidencia = (e: string) => {
        dispatch(setIncidenciaList({ incidenciaempleado: e }))

    }

    const handlegoBack = () => {
        
        if (data.routes.length > 0) {
            const currentRouteName = route.name; // Assuming you have route.name available
            const index = data.routes.indexOf(currentRouteName);
            if (index !== -1 && index > 0) {
                const previousRoute = data.routes[index - 1]; // Get the previous route
                if (currentRouteName === 'Asistencia') {
                    navigates('Inicio', {
                        read: false
                    })
                } else if(currentRouteName==='Estructura Documental') {
                    navigates('Inicio', {
                        read: false,
                    });
                }else{
                    navigates(previousRoute, {
                        read: false,
                    });
                }
            } else {
                navigates('Inicio', {
                    read: false,
                });

            }
        } else {
            navigates('Inicio', {
                read: false,
            });

        }
    };

    return (
        <View style={[tw`flex  w-full items-center justify-between `, { zIndex: -1 }]}>
            <SafeAreaView
                style={[
                    tw`flex w-full h-[200px] items-center justify-around pt-6`,
                    { backgroundColor: colorpallet.primary, zIndex: 16 },
                ]}
            >
                <View style={tw`flex w-full flex-row items-center justify-around p-4`}>
                    {route.name !== 'Inicio' && <TouchableOpacity style={tw`flex items-center`} onPress={() => handlegoBack()}>
                        <ArrowBack />
                    </TouchableOpacity>}

                    <View style={[tw`flex items-center justify-around pt-8`, { zIndex: 4 }]}>
                        <TouchableOpacity style={tw`mt-4 px-2`} onPress={() => navigates('Inicio')}>
                            <Image source={require('@/assets/img/logo.png')} style={tw`w-[268px] h-[37px]`} />
                        </TouchableOpacity>

                        <Text style={tw`text-[${colorpallet.textprimary}]  text-center pt-8 `}>{text}</Text>

                        {drop ? (
                            <View style={tw`w-full pt-4 `}>
                                <TextInput
                                    type='user'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`w-full h-[41px]`}
                                    placeholder="Filtrar Sucursal"
                                    onChangeText={(e: string) => searchUnits(e)}
                                />
                            </View>
                        ) : inputText ? (
                            <View style={tw`flex w-full  pt-4`}>
                                <TextInput
                                    type='email'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`w-full rounded border-2`}
                                    placeholder="Buscar Empleado"
                                    onChangeText={(e: string) => searchEmpleados(e)}
                                />
                            </View>
                        ) : trust ? (
                            <View style={tw`flex w-full  pt-4`}>
                                <TextInput
                                    type='email'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`w-full rounded border-2`}
                                    placeholder="Buscar Empleado"
                                    onChangeText={(e: string) => searchDocumentacion(e)}
                                />
                            </View>

                        ) : incidencia ? (
                            <View style={tw`flex w-full  pt-4`}>
                                <TextInput
                                    type='email'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`w-full rounded border-2`}
                                    placeholder="Buscar Empleado"
                                    onChangeText={(e: string) => searchEmpleadoIncidencia(e)}
                                />
                            </View>

                        ) : null}
                    </View>

                    <TouchableOpacity style={tw`flex items-center`} onPress={() => toggleDrawers()}>
                        <Collapse color='white' />
                    </TouchableOpacity>
                </View>









            </SafeAreaView>


            <SafeAreaView style={[tw`flex relative w-full h-[695px] bg-gray-300 items-center justify-between `, { zIndex: 11 }]}>

                {children}

            </SafeAreaView>


        </View>
    )
}

export default SecondaryLayout

const styles = StyleSheet.create({})