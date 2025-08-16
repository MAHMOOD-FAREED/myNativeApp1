import React from "react";
import { Text,View,StyleSheet ,Image} from "react-native";
const House = (props)=>{
    return(
        <>
        <View>

            <Text>
                 {props.location}
            </Text>
            <Image style = {styles.imgStyle} source={(props.scr)}/>
        </View>
        </>
    )
    
}
const styles = StyleSheet.create({
    imgStyle:{
        width:200,
        height:200
    }
    
    

})
export default House;