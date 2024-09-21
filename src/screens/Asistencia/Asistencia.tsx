import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import Possitive from '@/src/Icons/Possitive'
import PossitivePlus from '@/src/Icons/Possitive+'
import { getTime } from '@/lib/utils'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setTIme } from '@/src/Store/time.store';
import { RootState } from '@/src/Store'
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { navigates } from '@/RootNavigation'
import { setScanneds } from '@/src/Store/access.store'
import GetLocation from 'react-native-get-location'


const Asistencia = () => {

    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.timeSlice);
    

    const saveData=()=>{

        dispatch(setScanneds({scanned:true}))
        navigates('code',{start:false})
    }

    const geolocation=useCallback(async()=>{
        const { latitude,longitude}=(await GetLocation.getCurrentPosition({
         enableHighAccuracy: true,
         timeout: 60000,
       })) 
    //    alert(`Latitude: ${latitude}, Longitude: ${longitude}`);
     },[dispatch])
 
     useEffect(()=>{
         geolocation()
 
     },[geolocation])
 




    return (


        <SecondaryLayout text='ASISTENCIA DE EMPLEADOS' >
            <View style={tw`flex w-full  items-center justify-around pt-4 `}>
                <View style={tw`flex-grow-1  w-[360px]  bg-white rounded-lg items-center justify-around  pt-2 shadow-lg`}>
                    <View style={tw`flex w-full  items-center flex-row justify-start`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[88px] h-[88px] mx-4 `, { zIndex: 15 }]}
                            source={require('@/assets/img/profilePicture.png')}

                        />

                        <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>Padilla Solís {'\n'} luis ernesto</Text>


                    </View>
                    <View style={tw`flex w-full items-start justify-start px-8 pt-4`}>
                        <Text style={tw` text-[${colorpallet.primary}]  text-md uppercase`}>Puesto</Text>
                        <Text style={tw` text-[${colorpallet.primary}] font-bold text-md `}>Team Member</Text>

                        <Text style={tw` text-[${colorpallet.primary}]  text-md uppercase pt-4`}>Departamento</Text>
                        <Text style={tw` text-[${colorpallet.primary}] font-bold text-md  `}>Operaciones JIB | Operaciones Cantera</Text>

                        <Text style={tw` text-[${colorpallet.primary}] text-md uppercase pt-4`}>Subdepartamento</Text>
                        <Text style={tw` text-[${colorpallet.primary}] font-semibold text-md   `}>General</Text>



                    </View>




                </View>

                <View style={tw`flex-grow-1  w-[360px] h-[300px]  bg-white rounded-lg items-center justify-around  mt-4 shadow-lg `}>
                    <View style={tw`flex w-full  items-center flex-row justify-start`}>
                        <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg px-4 pt-2`}>Registro de entrada y salida</Text>
                    </View>
                    <View style={tw`flex-grow-1 w-full flex-row items-center justify-between `}>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[151.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2 ${data.reg_entrada_e ? `bg-yellow-500` : ``}`,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() =>
                            dispatch(setTIme({ reg_entrada_e: getTime() }))
                        } >
                            <PossitivePlus />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>Entrada</Text>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>{data.reg_entrada_e || '7:30 PM'}</Text>


                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[151.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2 ${data.reg_entrada_s ? `bg-yellow-500` : ``}`,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() =>
                            dispatch(setTIme({ reg_entrada_s: getTime() }))
                        } >
                            <Possitive />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>Salida</Text>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase `}>{data.reg_entrada_s || '7:30 PM'}</Text>


                            </View>
                        </TouchableOpacity>


                    </View>
                    <View style={tw`flex w-full  items-center flex-row justify-start`}>
                        <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg px-4 pt-2`}>Registro de descanso/comida</Text>
                    </View>
                    <View style={tw`flex-grow-1 w-full flex-row items-center justify-between `}>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[151.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2  ${data.reg_comida ? `bg-yellow-500` : ``}`,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() =>
                            dispatch(setTIme({ reg_comida: getTime() }))
                        }  >
                            <Possitive />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>Comida</Text>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>{data.reg_comida || '7:30 PM'}</Text>


                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[155.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2 ${data.reg_descanso_c ? `bg-yellow-500` : ``} `,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() =>
                            dispatch(setTIme({ reg_descanso_c: getTime() }))
                        } >
                            <PossitivePlus />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw`text-[${colorpallet.colorbutton}] font-semibold text-lg right-2`}>Reg.Comida</Text>
                                <Text style={tw`text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase `}>{data.reg_descanso_c || '7:30 PM'}</Text>
                            </View>
                        </TouchableOpacity>


                    </View>


                    <View style={tw`flex w-full  items-center flex-row justify-start `}>
                        <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg px-4 pt-2`}>Registro de tiempo extra</Text>
                    </View>
                    <View style={tw`flex-grow-1 w-full flex-row items-center justify-between `}>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[155.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2 ${data.reg_t_ext_entrada ? `bg-yellow-500` : ``} `,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() => {
                            dispatch(setTIme({ reg_t_ext_entrada: getTime() }))
                        }} >
                            <PossitivePlus />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg `}>HE entrada</Text>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase`}>{data.reg_t_ext_entrada || '3:26 PM'}</Text>


                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={{
                            ...tw`flex flex-row w-[155.64px] h-[60px] items-center justify-start px-4  rounded px-2 mx-2 ${data.reg_t_ext_salida ? `bg-yellow-500` : ``}`,
                            elevation: 4, // Ajusta este valor para cambiar la elevación y por lo tanto la profundidad de la sombra
                        }} onPress={() => {
                            dispatch(setTIme({ reg_t_ext_salida: getTime() }))
                        }} >
                            <PossitivePlus />
                            <View style={tw`flex items-start justify-end px-2`}>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg px-1 `}>HE salida</Text>
                                <Text style={tw` text-[${colorpallet.colorbutton}] font-semibold text-lg uppercase `}>{data.reg_t_ext_salida || '3:26 PM'}</Text>


                            </View>
                        </TouchableOpacity>


                    </View>
                    <View style={tw`pt-4`}>

                    </View>
                </View>

                <View style={tw`flex w-[360px] pt-4`}>
                    <Buttons
                        color='#FF5B57'
                        type='button'
                        text='SIGUIENTE EMPLEADO'
                        icon
                        onPress={() => saveData()} />

                </View>







            </View>



        </SecondaryLayout>
    )
}

export default Asistencia

const styles = StyleSheet.create({})
