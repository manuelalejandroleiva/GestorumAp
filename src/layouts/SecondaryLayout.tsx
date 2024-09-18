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


interface Props {
    children: ReactNode,
    text?: string
    drop?: boolean,
    inputText?: boolean

}

const SecondaryLayout = ({ children, text, drop = false, inputText = false }: Props) => {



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

    const handlegoBack = () => {
        if (data.routes.length > 0) {
            const currentRouteName = route.name; // Assuming you have route.name available
            const index = data.routes.indexOf(currentRouteName);
            if (index !== -1 && index > 0) {
                const previousRoute = data.routes[index - 1]; // Get the previous route
                navigates(previousRoute, {
                    read: false,
                });
            
            }
        }
    };

    return (
        <View style={tw`flex relative w-full items-center justify-between `}>
            <SafeAreaView style={[tw`flex w-full h-[200px] items-center justify-around pt-6 bg-[${colorpallet.primary}]`, { zIndex: 10 }]}>
                <View style={tw`flex w-full flex-row items-center  justify-around `}>
                    <TouchableOpacity style={tw`flex w-full items-center justify-around pr-10 `} onPress={handlegoBack} >
                        <ArrowBack />
                    </TouchableOpacity>

                    <View style={tw`flex w-full items-center justify-between  pt-12  `}>
                        <TouchableOpacity onPress={() => navigates('Inicio')}>
                            <Image source={require('@/assets/img/logo.png')} style={tw`w-[268px] h-[37px]`} />
                        </TouchableOpacity>
                        <View style={tw`flex w-full items-center justify-around pt-4
            `}>
                            <Text style={tw`text-[${colorpallet.textprimary}] `}> {text}</Text>

                        </View>
                        <View style={tw`flex w-full items-center`}>
                            {drop ? <View style={tw`flex w-full items-center justify-around  px-8  `}>
                                <TextInput

                                    type='user'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`flex w-[319px] h-[41px] `}
                                    placeholder="Filtrar Sucursales"
                                    onChangeText={(e: string) => searchUnits(e)}

                                />

                            </View> : inputText ? <View style={tw`flex-grow-1 w-full  items-center justify-around rounded-lg  px-8 bottom-4 `}>
                                <TextInput

                                    type='email'
                                    leftIcon={<Lupa color='#474A56' />}
                                    style={tw`rounded border-2 `}
                                    placeholder="Buscar Empleado"
                                    onChangeText={(e: string) => searchEmpleados(e)}

                                />
                            </View> : ``}

                        </View>

                    </View>
                    <TouchableOpacity style={tw`flex w-full items-center justify-end pl-8  `} onPress={() => toggleDrawers()}>
                        <Collapse color='white' />
                    </TouchableOpacity>
                </View>









            </SafeAreaView>


            <View style={[tw`flex relative w-full h-[695px] bg-gray-300 items-center justify-between `, { zIndex: 11 }]}>

                {children}

            </View>


        </View>
    )
}

export default SecondaryLayout

const styles = StyleSheet.create({})