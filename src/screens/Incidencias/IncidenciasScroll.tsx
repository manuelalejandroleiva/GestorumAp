import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { tw } from '@/lib'
import { InfinityScroll } from '@/src/components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import { DataIncidencias, DaysWeek, LogTypes } from '@/src/interfaces/IncidentsDepartament'
import { colorpallet } from '@/src/color/color'
import { Modals } from '@/src/components/Modal'
import ArrowLeft from '@/src/Icons/ArrowLeft'
import Cross from '@/src/Icons/Cross'
import { useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'

const IncidenciasScroll = () => {
  const data = useAppSelector((state: RootState) => state.IncidenciasDataSlice);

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


  const renderItem = ({ item }: { item: DataIncidencias }) => {


    return (

      <View style={tw`flex-grow-1 w-full items-center justify-between `}>


        {item.sub_department_crews.map((s, t: number) => {

          return (

            <><View key={t} style={tw`flex items-center flex-row justify-start px-4  w-[390px] h-[55px] bg-[${colorpallet.textprimary}] flex-wrap`}>
              <Text style={tw`font-semibold uppercase text-white text-lg`}>{s.sub_department_crew_name} </Text>

            </View>
              {s.employees.length > 0 ? s.employees.map((employee: any, s: number) => {
                return (
                  <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}

                  >
                    <View style={tw`flex flex-row w-full  items-center justify-between`}>
                      <View style={tw`flex   items-center flex-row justify-around px-4`} key={t}>
                        <Avatar
                          size={10}
                          rounded
                          containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
                          source={require('@/assets/img/profilePicture.png')}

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
                          {employee.schedule_days.flatMap((s: any, t: number) => {
                            const logValue = LogTypes[s.q as keyof typeof LogTypes];
                            let color = (logValue === LogTypes.q_ab) ? '#B9B9B9' :
                              (logValue === LogTypes.q_d) ? '#00ACAC' :
                                (logValue === LogTypes.q_fl) ? '#FF5B57' :
                                  '#00ACAC'; // Color predeterminado si no coincide

                            return (
                              <TouchableOpacity key={t}
                                style={tw`flex items-center  w-[24px] h-[24px] rounded-full bg-[${color}] border-1  pr-[2px] right-2 `}
                                onPress={() => openCloseModal(3)}>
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

                  <View>
                    <Avatar
                      size={20}
                      rounded
                      containerStyle={[tw`flex w-[100px] h-[80px] left-4 `, { zIndex: 15 }]}
                      source={require('@/assets/img/employeeno.jpg')}

                    />

                    <Text style={tw`font-bold text-md  `}>No existen empleados</Text>

                  </View>


                </TouchableOpacity>}

            </>
          )



        })}




      </View>

    );
  };
  return (
    <SecondaryLayout text='Incidencias' inputText>
      <View style={tw`flex w-full items-center justify-around`}>
        <InfinityScroll
          data={data.dataIncidencias as DataIncidencias[]}
          Component={renderItem} />
        <Modals width='390' heigt='450' margin='400' stateappear={stateManagement[0].appear}  >
          <View style={tw`flex-1 justify-between`}>
            <View style={tw`flex w-full  items-center flex-row justify-between`}>
              <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>

                <ArrowLeft color='black' />
              </TouchableOpacity>

              <View style={tw`flex items-start justify-start`}>
                <Text style={tw`font-bold uppercase `}>Seleccionar incidencia</Text>
              </View>



              <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>
                <Cross color="black" />

              </TouchableOpacity>

            </View>







          </View>

        </Modals>
      </View>
    </SecondaryLayout>

  )
}

export default IncidenciasScroll

const styles = StyleSheet.create({})