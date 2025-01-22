import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { Avatar } from 'react-native-elements'
import { ScrollView } from 'react-native-gesture-handler'
import { navigates } from '@/RootNavigation'
import { setDocumentacion } from '@/src/Store/documentacion.store'
import True from '@/src/Icons/true'
import False from '@/src/Icons/False'
import { Pencil } from '@/src/Icons/Pencil'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store'
import { colorpallet } from '@/src/color/color'
import IncidenciaService from '@/src/Services/Incidencias.service'
import { Incident } from '@/src/interfaces/IncidenciasInterface'
import { useToast } from 'react-native-toast-notifications'
import FontAwesome from 'react-native-vector-icons/FontAwesome';


import { useFieldControl } from '@/lib/Forms'

import { setIncidenciaFotografia } from '@/src/Store/Incidenciafotografia.store'
import { useRoute } from '@react-navigation/native'
import CameraIncidencias from '@/src/Icons/CameraIncidencias'
import { LogTypeColors, LogTypes } from '@/src/interfaces/IncidentsDepartament'
import { resetFacial } from '@/src/Store/facial.store'

const IncidenciasAction = () => {
    const dataEmployee = useAppSelector((state: RootState) => state.DocumentacionSlice);

    const [dataIncidencias, setDataIncidencias] = useState<Incident[]>()
    const [state, setState] = useState<boolean>(false)
    const route = useRoute()

    const toast = useToast()
    const [previousId, setPreviousId] = useState<number>();
    const dispatch = useAppDispatch()

    const incidenciavalue = {
        incidencia: useFieldControl<string>("", [])
    }







    const getDataIncidencia = useCallback(async () => {
        setState(true)
        const request = (await IncidenciaService.EmployeesGetLastIncidence({ employee_id: dataEmployee.idEmployee ? +dataEmployee.idEmployee : 0 })).data
        if (request.success) {
            setDataIncidencias(request.data.incidents)
            setState(false)
        } else {
            showToast(request.error, 'danger')

        }

    }, [dataEmployee.idEmployee, dataEmployee.counter])

    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
            placement: 'bottom',
            type,
            duration: 3000,
            successColor: colorpallet.red,
            successIcon: <FontAwesome name="check" size={18} color="white" />,
        });
    };

    useEffect(() => {
        getDataIncidencia()
    }, [getDataIncidencia])


    const getIncidenciaList = async (name: string, incidencia: string, id: number, incidentId: number) => {

        const request_name = (await IncidenciaService.EmployeesGetAllIncidence()).data.data.find(x => x.letters === name);
        if (request_name) {


            dispatch(setIncidenciaFotografia(
                {
                    name: request_name.name,
                    incidencia: incidencia,
                    id, incident_type_id: incidentId
                }))
            dispatch(resetFacial())
            navigates('IncidenciaFotografia')

        }       


        
    };


    return (
        <SecondaryLayout text='REGISTRAR INCIDENCIA'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-start mt-4`}>
                    <View style={tw`flex items-center justify-center top-4`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[114px]`, { zIndex: 15 }]}
                            source={{ uri: `https://${dataEmployee.picture}` }}
                        />
                    </View>
                    <View style={tw`flex flex-row items-center justify-around pt-6`}>

                        <Text style={tw`font-semibold text-sm uppercase pt-1`}>{dataEmployee.name}</Text>
                    </View>
                </View>
                <View style={tw`flex-grow w-[346px] max-h-[450px] items-center bg-white rounded-lg mt-4`}>
                    <View style={tw`flex w-full flex-row items-center justify-between`}>
                        <Text style={tw`text-black font-bold px-4`}>Incidencia</Text>


                    </View>
                    <View style={tw`flex flex-row w-full h-[29px] bg-[${colorpallet.graphcolor}]`}>
                        {/* Contenido adicional */}
                        <View style={tw`flex w-[260px] `}>

                        </View>
                        <View style={tw`flex flex-row items-center justify-end `}>
                            <CameraIncidencias color='white' />
                        </View>
                    </View>
                    <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow bg-white`}>
                        {!state ? dataIncidencias?.map((s, t) => {
                            const format=`q_${s.letters.toLowerCase()}`
                             const logValue = LogTypes[format as keyof typeof LogTypes];
                             const color = LogTypeColors[logValue as LogTypes] || '#00ACAC'; // Color predeterminado si no coincide
                            return (
                                <View key={t} style={tw`flex flex-row w-[346px] items-start py-1 justify-between `}>
                                    <View style={tw`flex w-[200px] items-start justify-start px-2 `}>
                                        <Text style={tw` text-black `}>{s.date_formatted}</Text>

                                    </View>
                                    <View style={tw`flex flex-row items-end justify-end `}>
                                        <TouchableOpacity key={t}
                                            style={tw`flex items-center  w-[28px] h-[28px] rounded-full bg-[${color}] border-1 justify-around  `}
                                        >
                                            <Text style={tw`text-white text-center right-0.3 `}> {s.letters}</Text>

                                        </TouchableOpacity>

                                        <TouchableOpacity style={tw`px-6 bottom-1`}>
                                            {s.evidence_file_name ? <True color="#008FA7" /> : <False color="#DF2929" />}
                                        </TouchableOpacity>

                                        <TouchableOpacity style={tw` pr-4`} onPress={() => getIncidenciaList(
                                            s.letters,
                                            s.date_formatted,
                                            s.id,
                                            s.incident_type_id)}>

                                            <Pencil />
                                        </TouchableOpacity>






                                    </View>

                                </View>


                            )
                        }) : <View style={tw`flex-1 w-full items-center justify-center py-10`}>
                            <Avatar
                                size={150}
                                rounded
                                containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                                source={require('@/assets/img/clockgestorum.gif')}

                            />
                        </View>}




                    </ScrollView>
                </View>
            </View>
        </SecondaryLayout>
    )
}

export default IncidenciasAction

const styles = StyleSheet.create({})