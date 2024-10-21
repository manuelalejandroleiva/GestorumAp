import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { InfinityScroll } from '@/src/components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import { EmployeeEnrolle } from '@/src/interfaces/EnrolleEmployeeInterface'
import { colorpallet } from '@/src/color/color'
import GreenButton from '@/src/Icons/GreenButton'
import IncidenciasService from '@/src/Services/Incidencias.service'
import { DatumIncidenciasList, IncidenciasList } from '@/src/interfaces/IncidenciasInterface'
import { useToast } from 'react-native-toast-notifications'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRoute } from '@react-navigation/native'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store'

import { navigates } from '@/RootNavigation'
import { setDocumentacion } from '@/src/Store/documentacion.store'



const IncidenciasModify = () => {

    const [state, setState] = useState<boolean>(false)
    const toast = useToast()
    const dispatch=useAppDispatch()
    const route = useRoute()
    const [employees, setEmployees] = useState<DatumIncidenciasList[]>([]);
    const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);
    const [dataStateCopy, setDataStateCopy] = useState<DatumIncidenciasList[]>([]);

    const getData = useCallback(async () => {
        setState(true)
        const data = (await IncidenciasService.EmployeesGet()).data
        if (data.success) {
            setEmployees(data.data)
            setDataStateCopy(data.data)
            setState(false)
        } else {
            showToast(data.error, "danger")

        }

    }, [route])



    const handleSearch = useCallback(() => {
        if (searchData.incidenciaempleado && searchData.incidenciaempleado.length > 0) {
            const filteredIncidencias = employees.filter(x =>
                //@ts-ignore
                x.fullname.toLowerCase().includes(searchData.incidenciaempleado.toLowerCase())
            );
            setDataStateCopy(filteredIncidencias);
        } else {

            setDataStateCopy([...employees])
        }
    }, [searchData.incidenciaempleado]);



    useEffect(() => {
        handleSearch();
    }, [handleSearch]);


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
        getData()

    }, [getData])
    const insicenciasAction=(data:DatumIncidenciasList)=>{
        dispatch(setDocumentacion({idEmployee:data.id.toString(),name:data.fullname,picture:data.photo,counter:0}))
        navigates('IncidenciasAction')
    }


    const renderItem = ({ item }: { item: DatumIncidenciasList }) => (
        <TouchableOpacity
            style={tw`flex w-[368px] h-[80px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}
            onPress={() => insicenciasAction(item)}
        >
            <View style={tw`flex w-full items-start flex-row justify-around`}>
                <Avatar
                    size={10}
                    rounded
                    containerStyle={[tw`w-[60px] h-[60px] mx-4`, { zIndex: 15 }]}
                    source={{ uri: `https://${item.photo}` }}
                />
                <View style={tw`flex w-[250px] items-center justify-center right-2 pt-1`}>
                    <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>
                        {item.fullname}
                    </Text>
                </View>
                <View style={tw`flex-1 items-center justify-end pt-4`}>
                    <GreenButton color='#FFC52D' />
                </View>
            </View>
        </TouchableOpacity>
    );
    return (
        <SecondaryLayout incidencia text='Registrar Asistencia'>

            {!state ? (
                <InfinityScroll
                    data={dataStateCopy}
                    Component={renderItem}
                />

            ) : (
                <View style={tw`flex-1 w-full items-center justify-center`}>
                    <Avatar
                        size={150}
                        rounded
                        containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                        source={require('@/assets/img/clockgestorum.gif')}

                    />
                </View>
            )}

        </SecondaryLayout>
    )
}

export default IncidenciasModify

const styles = StyleSheet.create({})