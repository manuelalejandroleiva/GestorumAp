import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { colorpallet } from '@/src/color/color';
import RedCross from '@/src/Icons/RedCross';
import RrowFront from '@/src/Icons/rrowFront';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import { Avatar } from 'react-native-elements';
import GreenButton from '@/src/Icons/GreenButton';
import { navigates } from '@/RootNavigation';
import EnrolarService from '@/src/Services/EnrolleEmployee.service';
import { EmployeeEnrolle } from '@/src/interfaces/EnrolleEmployeeInterface';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store';
import { useToast } from 'react-native-toast-notifications';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { setFacial } from '@/src/Store/facial.store';
import { useRoute } from '@react-navigation/native';

const Enrolar = () => {

    const route = useRoute()
    //@ts-ignore



    const [rollState, setRollState] = useState<boolean>(false);
    const [state,setState]=useState<boolean>(false)
    const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);
    const datas = useAppSelector((state: RootState) => state.facialSlice);
    

    const dispatch = useAppDispatch();
    const toast = useToast()
    const [employeeEnrolled, setEmployeeEnrolled] = useState<EmployeeEnrolle[]>([]);
    const [dataStateCopy, setDataStateCopy] = useState<EmployeeEnrolle[]>([]);
    const [dataCopy, setDataCopy] = useState<EmployeeEnrolle[]>([]);

    const getEmployeeEnrolled = useCallback(async () => {
        try {
            setState(true)
            const response = await EnrolarService.getEnrolleEmployees();
            const data = response.data.data;
    
            // Filtrar según rollState
            const filteredEmployees = !rollState 
                ? data.filter(x => !x.has_enrolled) // Mostrar solo no inscritos cuando rollState es false
                : data.filter(x => x.has_enrolled); // Mostrar solo inscritos cuando rollState es true
    
            setEmployeeEnrolled(filteredEmployees);
            setDataStateCopy(filteredEmployees); // Copiar la lista filtrada en dataStateCopy
            setDataCopy(data); // Mantener una copia del conjunto completo de datos
            setState(false)
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    }, [rollState,route]);
    
    const handleSearch = useCallback(() => {
        if (searchData.empleadossearch && searchData.empleadossearch.length > 0) {
            const filteredIncidencias = dataStateCopy.filter(x =>
                //@ts-ignore
                x.fullname.toLowerCase().includes(searchData.empleadossearch.toLowerCase())
            );
            setDataStateCopy(filteredIncidencias);
        } else {
            const filteredEmployees = !rollState
                ? dataCopy.filter(x => !x.has_enrolled) // Mostrar no inscritos si rollState es false
                : dataCopy.filter(x => x.has_enrolled); // Mostrar inscritos si rollState es true
    
            setDataStateCopy(filteredEmployees);
        }
    }, [searchData.empleadossearch, rollState]);



    useEffect(() => {
        getEmployeeEnrolled();
    }, [getEmployeeEnrolled]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);

    const filterRolState = () => {
        setRollState(prevState => !prevState);
    };

    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
            placement: "bottom",
            type: type,
            duration: 3000,
            successColor: colorpallet.red,
            successIcon: <FontAwesome name="check" size={18} color={"white"} />,
        });
    };

    const rollePeople = (item: EmployeeEnrolle) => {
        if (!rollState) {
            dispatch(setFacial(
                {
                    idEmployee: item.id.toString(),
                    name: item.fullname,
                    enrolled:item.has_enrolled,
                    picture: item.photo
                }))
            navigates('Signature', {
                read: false
            })
        } else {
            showToast(`Cliente ya enrolado`, "success")
        }





    }




    const renderItem = ({ item }: { item: EmployeeEnrolle }) => (
        <TouchableOpacity
            style={tw`flex w-[368px] h-[80px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}
            onPress={() => rollePeople(item)}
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
        <SecondaryLayout text='ENROLAMIENTO DE EMPLEADOS' inputText>
            <View style={tw`flex w-full items-center justify-around`}>
                <TouchableOpacity
                    style={tw`flex flex-row w-full items-center justify-center bg-[${!rollState ? colorpallet.redRoll : colorpallet.green}]`}
                    onPress={filterRolState}
                >
                    {rollState && (
                        <View style={tw`flex items-end justify-end`}>
                            <ArrowLeft color='white' />
                        </View>
                    )}
                    <View style={tw`flex flex-row w-[350px] items-center justify-around`}>
                        <Text style={tw`text-white uppercase text-lg`}>
                            {!rollState ? 'Sin enrolar X' : 'Enrolados ✓'}
                        </Text>
                    </View>
                    {!rollState && (
                        <View style={tw`flex items-end justify-end`}>
                            <RrowFront color='white' />
                        </View>
                    )}
                </TouchableOpacity>
            </View>
            {!state ?(
                 <InfinityScroll
                 data={dataStateCopy}
                 Component={renderItem}
             />

            ):(
                <View style={tw`flex-1 w-full items-center justify-center`}>
                  <Avatar
                                size={150}
                                rounded
                                containerStyle={[tw`w-[250px] h-[250px] mx-4 `, { zIndex: 15 }]}
                                source={require('@/assets/img/clockgestorum.gif')}
    
                            />
                </View>
              ) }
           
        </SecondaryLayout>
    );
};

export default Enrolar;
