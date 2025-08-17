 import { useNavigation } from "expo-router";
import React from "react";
import { Button, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Home = () => {
    // console.log("hello ",props);
    
  const navigation = useNavigation();  
  return (
    <ScrollView>
      <View style={styles.homeStyle}>
        <Text style={styles.textStyleM}>Welcome to Information Center</Text>

        <View>
          <TouchableOpacity>
            <Image style={styles.imgStyle} source={require("../assets/images/image.png")} />
          </TouchableOpacity>
          <Text style={styles.textStyle}>Mr Hamza</Text>
        </View>

        <Button
          style={styles.buttonStyle}
          onPress={() => navigation.navigate("Family")}
          title="View Family Members"
        />

        <TouchableOpacity style={styles.whiteButton} onPress={() => navigation.navigate("ScreenList")}>
          <Text style={styles.whiteColor}>View Friends</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.whiteButton} onPress={() => navigation.navigate("Houses")}>
          <Text style={styles.whiteColor}>View Houses</Text>
        </TouchableOpacity>

        {/* Example icon usage */}
        {/* <TouchableOpacity>
          <Icon name="home" size={30} solid style={[styles.iconStyle]} />
        </TouchableOpacity> */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    color: "white",
    paddingTop: 10,
    textAlign: "center",
  },
  textStyleM: {
    color: "white",
    paddingTop: 10,
    textAlign: "center",
    fontSize: 25,
  },
  iconStyle: {
    color: "white",
  },
  homeStyle: {
    backgroundColor: "black",
    flex: 1,
    alignItems: "center",
    gap: 20,
    padding: 20,
  },
  whiteColor: {
    color: "white",
    fontSize: 20,
  },
  whiteButton: {
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  imgStyle: {
    width: 200,
    height: 200,
    resizeMode: "cover",
    marginTop: 20,
  },
  buttonStyle: {
    backgroundColor: "white",
    color: "black",
    marginVertical: 10,
  },
});

export default Home;
