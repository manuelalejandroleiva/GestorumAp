import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { colorpallet } from '@/src/color/color'
import { InfinityScroll } from '@/src/components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import GreenButton from '@/src/Icons/GreenButton'
import { navigates } from '@/RootNavigation'

import Employees from '@/src/Services/EnrolleEmployee.service'
import { EmployeeEnrolle } from '@/src/interfaces/EnrolleEmployeeInterface'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setDocumentacion } from '@/src/Store/documentacion.store'
import { RootState } from '@/src/Store'
import { useRoute } from '@react-navigation/native'


const Documentacion = () => {
  const dispatch = useAppDispatch()
  const [dataEmployee, setDataEmployee] = useState<EmployeeEnrolle[]>()

  const [state, setState] = useState<boolean>(false)
  const [dataStateCopy, setDataStateCopy] = useState<EmployeeEnrolle[]>([]);
  const dataToken = useAppSelector((state: RootState) => state.TokenSlice);

  const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);


  const getEmployee = useCallback(async () => {
    if (dataToken.token) {
      setState(true)
      const employee = (await Employees.getEnrolleEmployees()).data
      setDataEmployee(employee.data)
      setDataStateCopy(employee.data)
      setState(false)

    }

  }, [dataToken.token]);


  const handleSearch = useCallback(() => {
    if (searchData.documentaciono && searchData.documentaciono) {
      const filteredIncidencias = dataStateCopy?.filter(x =>
        //@ts-ignore
        x.fullname.toLowerCase().includes(searchData.documentaciono.toLowerCase())
      );
      setDataEmployee(filteredIncidencias as EmployeeEnrolle[]);
    } else {
      setDataEmployee([...dataStateCopy])
    }
  }, [searchData.documentaciono]);

  useEffect(() => {
    getEmployee()
  }, [getEmployee])


  useEffect(() => {
    handleSearch();
  }, [handleSearch]);



  const PostDocumentacion = (item: EmployeeEnrolle) => {

    dispatch(setDocumentacion({
      idEmployee: item.id.toString(),
      name: item.fullname,
      picture: item.photo && item.photo,
      counter: 0
    }))
    navigates('DEmpleados')
  }


  const renderItem = ({ item }: { item: EmployeeEnrolle }) => (
    <TouchableOpacity style={tw`flex  w-[368px] h-[80px]  bg-white rounded-lg items-center justify-around  mt-4 shadow-lg`}
      onPress={() => PostDocumentacion(item)}>
      <View style={tw`flex w-full  items-start flex-row justify-around`}>
        <Avatar
          size={10}
          rounded
          containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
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

  )







  return (
    <SecondaryLayout text='DICUMENTACIÓN DE EMPLEADOS' trust>

      {!state ? <InfinityScroll
        data={dataEmployee as EmployeeEnrolle[]}
        Component={renderItem} style={tw`mb-[60px]`} />
        :
        <View style={tw`flex-1 w-full items-center justify-center py-10`}>
          <Avatar
            size={150}
            rounded
            containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
            source={require('@/assets/img/clockgestorum.gif')}

          />
        </View>}


    </SecondaryLayout>

  )
}

export default Documentacion

const styles = StyleSheet.create({})