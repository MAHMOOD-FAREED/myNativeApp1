import React from "react";
import { Text,View,StyleSheet, ScrollView } from "react-native";
import House from "./Components/House"
import img1 from "../assets/images/h1.jpeg"
import img2 from "../assets/images/h2.jpeg"
import img3 from "../assets/images/h3.jpeg"
import img4 from "../assets/images/h4.jpeg"

const Houses = ()=>{
    return(
        <>
        <ScrollView style = {styles.screenStyle}>

            <Text>
                All the House
            </Text>
            <House style = {styles.componenetStyle}  location = "Eden Garden" scr = {img1} />
            <House location = "Eden Executive" scr = {img2} />
            <House location = "Eden Valley" scr =  {img3} />
            <House location = "Eden Orchard" scr =  {img4} />
        </ScrollView>
        </>
    )
}
const styles = StyleSheet.create({
    screenStyle:{
       
      
    }
    ,
    componenetStyle: {
       
        marginTop:40
        
    }

})
export default Houses