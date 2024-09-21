import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { tw } from '@/lib'
import { InfinityScroll } from '@/src/components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import { DataIncidencias, DaysWeek, LogTypeColors, LogTypes, SubDepartmentCrew } from '@/src/interfaces/IncidentsDepartament'
import { colorpallet } from '@/src/color/color'
import { Modals } from '@/src/components/Modal'
import ArrowLeft from '@/src/Icons/ArrowLeft'
import Cross from '@/src/Icons/Cross'
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { useFieldControl } from '@/lib/Forms'

import TokenService from '@/src/Services/token.service'
import { decode, encode } from 'base-64'
import moment from 'moment'
import AttendanceScreen from '@/src/components/TimeDisplay/TimeDisplay'
import { IncidenciaDataInterface, setIncidenciaData } from '@/src/Store/IncidenciaData.store'
import { setIncidenciaList } from '@/src/Store/IncidenciaList.store'

interface DataEntrance {
  entrance?: string,
  dinnertime?: string,
  dinnerback?: string,
  exit?: string,
  etentrance?: string,
  etexit?: string,
  rest?: string,
  date: string
}

const IncidenciasScroll = () => {
  const data = useAppSelector((state: RootState) => state.IncidenciasDataSlice);
  const [copyData, setCopyData] = useState<DataIncidencias[]>(data.dataIncidencias)


  const [domain, setDomain] = useState<string>()
  const dispatch = useAppDispatch()
  const searchData = useAppSelector((state: RootState) => state.IncidenciasListSlice);



  const registryAttendance = {
    registryData: useFieldControl<DataEntrance>({
      date: '',
      entrance: '',
      dinnertime: '',
      dinnerback: '',
      exit: '',
      etentrance: '',
      etexit: '',
      rest: ''
    }, [])

  }

  const [stateManagement, setStateManagement] = useState([
    {
      appear: false
    },

  ])
  const openCloseModal = (id: number) => {
    setStateManagement(prevState =>
      prevState.map((item, index) =>
        index === id ? { ...item, appear: !item.appear } : item
      )
    );
  };

  const getToken = useCallback(async () => {
    const token = await TokenService.getFullToken()
    setDomain(decode(encode(`${process.env.API_PROTOCOL}` + decode(token?.connect as string) + `/`)))


  }, [])





  // const handleSearch = useCallback(() => {
  //   if (searchData.empleadossearch && searchData.empleadossearch) {

  //     Here it search by sub_department_crew_name or employee_name

  //     const filteredIncidencias = data.dataIncidencias.flatMap((incidencia) => {
  //       const filteredCrews = incidencia.sub_department_crews.filter(crew =>
  //         crew.sub_department_crew_name.toLowerCase().includes(searchData.empleadossearch as string) ||
  //         crew.employees.some(employee => employee.employee_name.toLowerCase().includes(searchData.empleadossearch as string))
  //       );

  //       Solo devolver incidencias que tengan crews filtrados
  //       if (filteredCrews.length > 0) {
  //         return {
  //           ...incidencia,
  //           sub_department_crews: filteredCrews
  //         };
  //       }

  //       return []; // Devolver un array vacío si no hay crews filtrados
  //     });
  //     setCopyData(filteredIncidencias)




  //   } else {

  //     setCopyData([...copyData])
  //   }
  // }, [searchData.empleadossearch]);

  // useEffect(() => {
  //   handleSearch();
  // }, [handleSearch]);


  useEffect(() => {
    getToken()
  }, [getToken])



  const renderItem = ({ item }: { item: DataIncidencias }) => {

    return (

      <View style={tw`flex-grow-1 w-full items-center justify-between `}>


        {item.sub_department_crews.map((s, t: number) => {


          return (

            <><View key={t} style={tw`flex items-center flex-row justify-start px-4  w-[390px] h-[55px] bg-[${colorpallet.textprimary}] flex-wrap`}>
              <Text style={tw`font-semibold uppercase text-white text-lg`}>{s.sub_department_crew_name} </Text>

            </View>
              {s.employees.length > 0 ? s.employees.flatMap((employee, s: number) => {
                


                return (
                  <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}

                  >
                    <View style={tw`flex flex-row w-full  items-center justify-between`}>
                      <View style={tw`flex   items-center flex-row justify-around px-4`} key={t}>
                        <Avatar
                          size={10}
                          rounded
                          containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
                          source={{ uri: employee.employee_photo && domain + employee.employee_photo }}

                        />


                      </View>

                      <View style={tw`flex items-start justify-around `}>
                        <View style={tw`flex w-[240px]`}>
                          <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg uppercase `}
                            numberOfLines={2}
                            ellipsizeMode="tail">{employee.employee_name}</Text>
                        </View>

                        <View style={tw`flex flex-row items-center justify-between gap-4`}>
                          {item.days_short.map((day: any, count: number) => {
                            const dayweek = DaysWeek[day as keyof typeof DaysWeek];

                            return (
                              <View style={tw`flex`} key={count} >
                                <Text style={tw` text-[${colorpallet.gray}] font-semibold  uppercase`}>{dayweek as string}</Text>
                              </View>
                            )
                          })}



                        </View>
                        <View style={tw`flex w-[250px] flex-row items-center justify-around`}>
                          {employee.schedule_days.flatMap((s, t: number) => {
                            

                            const todayDate = new Date()
                            const datestore = new Date(s.date)
                            const logValue = LogTypes[s.q as keyof typeof LogTypes];
                            const color = LogTypeColors[logValue as LogTypes] || '#00ACAC'; // Color predeterminado si no coincide
                            const compareDate = (datestore <= todayDate) && (logValue !== 'D' && logValue!==undefined)
                            return (
                              <TouchableOpacity key={t}
                                style={tw`flex items-center  w-[24px] h-[24px] rounded-full bg-[${color}] border-1  pr-[2px] right-2 `}
                                onPress={() => {
                                  if (compareDate) {
                                    registryAttendance.registryData.handleInputValue({
                                      entrance: s.et,
                                      dinnertime: s.mst,
                                      etentrance: s.eh_et,
                                      etexit: s.eh_dept,
                                      exit: s.dept,
                                      dinnerback: s.met,
                                      rest: s.is_rest_day,
                                      date: s.date.toString()

                                    })
                                    openCloseModal(0)


                                  }





                                }}>
                                <Text style={tw`text-white`}> {logValue}</Text>



                              </TouchableOpacity>

                            )
                          })}





                        </View>



                      </View>

                    </View>

                  </TouchableOpacity>
                )
              }) :

                <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}>



                  <Text style={tw`font-bold text-md  `}>No existen empleados</Text>




                </TouchableOpacity>}

            </>
          )



        })}


        <Modals heigt='50' stateappear={stateManagement[0].appear}  >
          <View style={tw`flex-1 w-full justify-between pt-4`}>
            <View style={tw`flex flex-row w-full justify-around  `}>


              <View style={tw`flex w-full  items-center flex-row justify-between`}>
                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>
                  <ArrowLeft color='black' />
                </TouchableOpacity>

                <View style={tw`flex items-start justify-start`}>
                  <Text style={tw`font-bold uppercase `}>Registro de Asistencia</Text>
                </View>
                <View style={tw`flex w-[100px]`}></View>
                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>
                  <Cross color="black" />

                </TouchableOpacity>

              </View>

            </View>
            <View style={tw`flex w-full  items-center justify-center px-4`}>
              <View style={tw`flex w-full flex-row items-center justify-between`}>
                <Text style={tw`text-black font-bold px-8`}>Incidencia</Text>
                <View style={tw`flex flex-row items-end justify-end mx-8 gap-4`}>
                  <Text style={tw`text-black font-bold  `}>Hora</Text>

                </View>
              </View>
              <View style={tw`flex w-full h-[29px] items-center justify-center bg-[${colorpallet.graphcolor}]`}>
                <Text style={tw`text-white font-normal `}>
                  {registryAttendance.registryData.value['date']}
                </Text>
              </View>


            </View>
            <AttendanceScreen registryAttendance={registryAttendance} />





          </View>

        </Modals>




      </View>

    );
  };
  return (
    <SecondaryLayout text='Incidencias' inputText>
      <View style={tw`flex w-full items-center justify-around`}>
        <InfinityScroll
          data={copyData as DataIncidencias[]}
          Component={renderItem} />

      </View>
    </SecondaryLayout>

  )
}

export default IncidenciasScroll

const styles = StyleSheet.create({})