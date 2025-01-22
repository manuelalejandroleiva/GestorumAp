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
import { Employee, ResponseListInterface } from '@/src/interfaces/EmployeeInterface';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { FacialInterface, setFacial } from '@/src/Store/facial.store';
import { RootState } from '@/src/Store';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useToast } from 'react-native-toast-notifications';
import { useRoute } from '@react-navigation/native';

const Facial = () => {
    const route = useRoute()
    //@ts-ignore



    const [rollState, setRollState] = useState<boolean>(false);
    const [state, setState] = useState<boolean>(false)
    const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);
    const dataDocumentacion = useAppSelector((state: RootState) => state.DocumentacionSlice);
    const dispatch = useAppDispatch();
    const toast = useToast()
    const [employeeEnrolled, setEmployeeEnrolled] = useState<ResponseListInterface[]>([]);
    const [dataStateCopy, setDataStateCopy] = useState<ResponseListInterface[]>([]);
    const [dataCopy, setDataCopy] = useState<ResponseListInterface[]>([]);

    const getEmployeeEnrolled = useCallback(async () => {
        try {
            setState(true)
            const response = await EmployeeService.getEmployees();
            const data = response.data.data;
            // Filtrar según rollState
            const filteredEmployees = !rollState
                ? data.filter(x => !x.facial) 
                : data.filter(x => x.facial); 

            setEmployeeEnrolled(filteredEmployees);
            setDataStateCopy(filteredEmployees);
            setDataCopy(data); 
            setState(false)
        } catch (error) {
            showToast('Error obteniendo los empleados',"danger")
        }
    }, [rollState, dataDocumentacion.counter]);

    const handleSearch = useCallback(() => {
        if (searchData.empleadossearch && searchData.empleadossearch.length>0) {
            const filteredIncidencias = dataCopy.filter(x =>
                //@ts-ignore
                x.fullname.toLowerCase().includes(searchData.empleadossearch.toLowerCase())
            );
            setDataStateCopy(filteredIncidencias);
        } else {
            const filteredEmployees = !rollState
            ? dataCopy.filter(x => !x.facial) 
            : dataCopy.filter(x => x.facial); 

            setDataStateCopy([...filteredEmployees])
        }
    }, [searchData.empleadossearch]);




    useEffect(() => {
        getEmployeeEnrolled();
    }, [getEmployeeEnrolled]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);


    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
            placement: "bottom",
            type: type,
            duration: 3000,
            successColor: colorpallet.red,
            successIcon: <FontAwesome name="check" size={18} color={"white"} />,
        });
    };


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
        navigates('FacialCamera',{
            start:'Facial',
            read:'Identificacion Facial'
        });
    }, [dispatch]);





    const EmployeeItem = ({ item }: { item: Employee }) => (
        <TouchableOpacity
            style={tw`flex w-[368px] h-[80px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}
            onPress={()=>dispatchDatafacial(item)}
        >
            <View style={tw`flex w-full items-start flex-row justify-around pt-2`}>
                <Avatar
                    size={60}
                    rounded
                    containerStyle={tw`w-[60px] h-[60px] mx-4`}
                    source={{ uri: `https://${item.photo}` }}
                />
                <View style={tw`flex w-[240px] items-center justify-center pt-1 flex-wrap`}>
                    <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>
                        {item.fullname}
                    </Text>
                </View>
                <View style={tw`flex items-center justify-end  pt-4`}>
                    <GreenButton color='#FFC52D' />
                </View>
            </View>
        </TouchableOpacity>
    );

    const FilterButton = () => (
        <TouchableOpacity
            style={tw`flex flex-row w-full items-center justify-center bg-[${!rollState ? colorpallet.redRoll : colorpallet.green}]`}
            onPress={()=>FilterRolState()}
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
        <SecondaryLayout text='Identificacion Facial' inputText>
            {!state ?<View style={tw`flex w-full items-center justify-around`}>
                <FilterButton />
                <InfinityScroll
                    data={dataStateCopy}
                    Component={EmployeeItem}
                    style={tw`mb-[60px]`}
                />
            </View>:
            <View style={tw`flex-1 w-full items-center justify-center `}>
            <Avatar
              size={150}
              rounded
              containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
              source={require('@/assets/img/clockgestorum.gif')}
            />
          </View>}
        </SecondaryLayout>
    );
};

export default Facial;
