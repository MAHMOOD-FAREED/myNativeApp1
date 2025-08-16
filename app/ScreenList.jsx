import { Background } from "@react-navigation/elements";
import { goBack } from "expo-router/build/global-state/routing";
import React from "react";
import {Text,View,FlatList,StyleSheet,Button} from 'react-native';
const ScreenList = ({navigation})=>{
    const friends = [
        {
            name:"ali"
            ,key:"1"
            ,age:20
        }
        ,
         {
            name:"ahmad"
            ,  key:"2"

            ,age:20
        }
        ,
         {
            name:"sabir"
            , key:"3"
            ,age:22
        }
        ,{
            name:"akhtar",key:"22"
            ,age:25
        }
          ,{
            name:'khwaja'
             ,key:"4"
             ,age:24
        }
          ,{
            name:'humaira'
             ,key:"5"
             ,age:23
        }
          ,{
            name:'usman'
            , key:"6"
            ,age:22
        }
        
    ]
    return(
        <>
        <View style = {styles.scrrenStyle}>
              <Text style = {styles.textStyleM}>

             All the FRIENDS 
        </Text> 
        <FlatList
        //  horizontal
        // showsHorizontalScrollIndicator = {false}
         keyExtractor={(friend)=>friend.key}
        data={friends} renderItem={({item})=>{
            return (
                <Text style = {styles.textStyle}>
                    {`${item.name}-Age ${item.age}`}
                </Text>

                
            )

        }} />

         


        </View>
        
        </>
        
    )
};
const styles = StyleSheet.create({
    textStyle:{
        
         marginVertical:20,
         marginHorizontal:20,

  
         color:"white"
    },
     textStyleM:{
color:"white",
 paddingTop:10,
        textAlign:"center",
        fontSize:20

    },
     
    scrrenStyle:{
         backgroundColor:"black",
         flex:1 

    }
})

 
 
export default ScreenList;