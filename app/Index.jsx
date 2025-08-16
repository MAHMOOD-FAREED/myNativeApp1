  

 import { createAppContainer } from "react-navigation";
import { createStackNavigator } from "react-navigation-stack";
import Family from "./Family";
import Home from "./Home";
import Houses from "./Houses";
import ScreenList from "./ScreenList";
 
   const navigator = createStackNavigator(
    {
    Home: {screen:Home},
    Family:{screen:Family},
     Houses:{screen:Houses},
     ScreenList:{screen:ScreenList}

  },
  {
    initialRouteName: "Home",
    defaultNavigationOptions: {
      title: "App",
    },
  }
);

const AppContainer = createAppContainer(navigator);


  const Index = ()=> {
  return <AppContainer />
}
export default Index