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

const Enrolar = () => {
    const [rollState, setRollState] = useState<boolean>(false);
    const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);
    const dispatch = useAppDispatch();
    const [employeeEnrolled, setEmployeeEnrolled] = useState<EmployeeEnrolle[]>([]);
    const [dataStateCopy, setDataStateCopy] = useState<EmployeeEnrolle[]>([]);
    const [dataCopy, setDataCopy] = useState<EmployeeEnrolle[]>([]);

    const getEmployeeEnrolled = useCallback(async () => {
        try {
            
            const response = await EnrolarService.getEnrolleEmployees();            
            const data = response.data.data;
            setEmployeeEnrolled(!rollState ? data.filter(x => !x.has_enrolled) : data.filter(x => x.has_enrolled));
            setDataCopy(data);
            setDataStateCopy(!rollState ? data.filter(x => !x.has_enrolled) : data.filter(x => x.has_enrolled));
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    }, [rollState]);

    const handleSearch = useCallback(() => {
        if (searchData.empleadossearch && searchData.empleadossearch.length > 0) {
            const filteredIncidencias = dataStateCopy.filter(x =>
                //@ts-ignore
                x.fullname.toLowerCase().includes(searchData.empleadossearch.toLowerCase())
            );
            setDataStateCopy(filteredIncidencias);
        } else {
            setDataStateCopy(!rollState ? dataCopy.filter(x => !x.has_enrolled) : dataCopy.filter(x => x.has_enrolled));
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

    const renderItem = ({ item }: { item: EmployeeEnrolle }) => (
        <TouchableOpacity
            style={tw`flex w-[368px] h-[80px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}
            onPress={() => navigates('Signature')}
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
            <InfinityScroll
                data={dataStateCopy}
                Component={renderItem}
            />
        </SecondaryLayout>
    );
};

export default Enrolar;
