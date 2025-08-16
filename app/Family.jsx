import React from 'react'
import {View,Text,FlatList,StyleSheet} from "react-native"
import Icon from "react-native-vector-icons/FontAwesome"
 
const Family = () => {
    const familyMembers = [
        {
            name:"anjum",
            relation:"father"

        },
          {
            name:"Mrs anjum",
            relation:"mother"

        },
          {
            name:"khizar",
            relation:"brother"

        },
          {
            name:"ania",
            relation:"sister"

        },
          {
            name:"noman",
            relation:"brother"

        }
    ]
  return (
    <>
    <View style = {styles.bgStyle}>


        <Text style = {styles.textStyle}>
    All the Family Members

        </Text>
        <FlatList
        // horizontal
        keyExtractor={(familyMembers)=>familyMembers.name}
        data = {familyMembers} renderItem = {({item})=>{
            return(
<Text  style = {styles.listStyle}
 >{`${item.relation}:   ${item.name}`}</Text>
            )
        }} />
    </View>

    </>
  )
}
const styles = StyleSheet.create({
    listStyle:{
        marginHorizontal:10
        ,marginVertical:20,
         color: "white",
         fontSize:20 
    },
    bgStyle:{
        backgroundColor :"black",
        flex:1 
    },
    textStyle:{
        color:"white",
         paddingTop:10,
        textAlign:"center",
        fontSize:20
    }
})

export default Family
