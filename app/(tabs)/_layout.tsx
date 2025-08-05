import { View, Text, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { icons } from '@/constants/icons'

const _layout = () => {
  return (
    <Tabs>
        <Tabs.Screen
           name="index"
           options={{
            headerShown:false,
            title:"Home",
            tabBarIcon:({focused}) => (
                <View>
                    <Image className='size-5'
                        source={icons.Home}
                    />
                </View>
            )
        }} 
        />
        <Tabs.Screen
            name="profile"
            options={{
                headerShown:false,
                title:"Austin",
                tabBarIcon:({focused}) => (
                    <View>
                        <Image className='size-5'
                            source={icons.Profile}
                        />
                    </View>
                )
            }}
        />
    </Tabs>
  )
}

export default _layout