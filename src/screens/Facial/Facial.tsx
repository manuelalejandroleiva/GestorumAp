import { Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { colorpallet } from '@/src/color/color';
import RrowFront from '@/src/Icons/rrowFront';
import EmployeeService from '@/src/Services/Employee.serviice';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import { Avatar } from 'react-native-elements';
import GreenButton from '@/src/Icons/GreenButton';
import { navigates } from '@/RootNavigation';
import { Employee } from '@/src/interfaces/EmployeeInterface';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { FacialInterface, setFacial } from '@/src/Store/facial.store';
import { RootState } from '@/src/Store';

const Facial = () => {
    const dispatch = useAppDispatch();
    const [rollState, setRollState] = useState<boolean>(false);
    const [dataStateCopy, setDataStateCopy] = useState<Employee[]>([]);
    const datas = useAppSelector((state: RootState) => state.accessSlice);

    const fetchEmployee = useCallback(async () => {
        try {
            const response = await EmployeeService.getEmployees();
            const { data } = response.data;
            setDataStateCopy(rollState ? data.with_facial : data.without_facial);
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    }, [rollState]);

    useEffect(() => {
        fetchEmployee();
    }, [fetchEmployee, datas.active]);

    const FilterRolState = useCallback(() => {
        const filteredData = rollState
            ? dataStateCopy.filter(x => !x.facial)
            : dataStateCopy.filter(x => x.facial);

        setDataStateCopy(filteredData);
        setRollState(prev => !prev);
    }, [rollState, dataStateCopy]);

    const dispatchDatafacial = useCallback(async (item: Employee) => {
        dispatch(setFacial({
            name: item?.fullname,
            picture: `https://${item.photo}`,
            idEmployee: item.id.toString()
        } as FacialInterface));
        navigates('FacialCamera');
    }, [dispatch]);

    const EmployeeItem = ({ item }: { item: Employee }) => (
        <TouchableOpacity
            style={tw`flex w-[368px] h-[80px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}
            onPress={() => dispatchDatafacial(item)}
        >
            <View style={tw`flex w-full items-start flex-row justify-around pt-2`}>
                <Avatar
                    size={60}
                    rounded
                    containerStyle={tw`w-[60px] h-[60px] mx-4`}
                    source={{ uri: `https://${item.photo}` }}
                />
                <View style={tw`flex w-[280px] items-center justify-center pt-1`}>
                    <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>
                        {item.fullname}
                    </Text>
                </View>
                <View style={tw`flex items-center justify-end pt-8 right-2`}>
                    <GreenButton color='#FFC52D' />
                </View>
            </View>
        </TouchableOpacity>
    );

    const FilterButton = () => (
        <TouchableOpacity
            style={tw`flex flex-row w-full items-center justify-center bg-[${!rollState ? colorpallet.redRoll : colorpallet.green}]`}
            onPress={FilterRolState}
        >
            {rollState && (
                <View style={tw`flex items-end justify-end`}>
                    <ArrowLeft color='white' />
                </View>
            )}
            <View style={tw`flex flex-row w-[350px] items-center justify-around`}>
                <Text style={tw`text-white uppercase text-lg`}>
                    {!rollState ? 'Sin Registrar X' : 'Registrados'}
                </Text>
            </View>
            {!rollState && (
                <View style={tw`flex items-end justify-end`}>
                    <RrowFront color='white' />
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <SecondaryLayout text='Registro Facial' inputText>
            <View style={tw`flex w-full items-center justify-around`}>
                <FilterButton />
                <InfinityScroll
                    data={dataStateCopy}
                    Component={EmployeeItem}
                />
            </View>
        </SecondaryLayout>
    );
};

export default Facial;
