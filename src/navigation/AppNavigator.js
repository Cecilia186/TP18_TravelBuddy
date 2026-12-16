import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState } from "react";

import DetailScreen from "../screens/DetailScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#F8F5FF" },
        headerTintColor: "#5B3E96",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Travel Buddy" }}
      />

      <Stack.Screen name="Detail" options={{ title: "Detail Destinasi" }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function SearchStack({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#F8F5FF" },
        headerTintColor: "#5B3E96",
      }}
    >
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: "Pencarian" }}
      />

      <Stack.Screen name="Detail" options={{ title: "Detail Destinasi" }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function FavoritesStack({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#F8F5FF" },
        headerTintColor: "#5B3E96",
      }}
    >
      <Stack.Screen name="Favorites" options={{ title: "Favorit" }}>
        {(props) => <FavoritesScreen {...props} favorites={favorites} />}
      </Stack.Screen>

      <Stack.Screen name="Detail" options={{ title: "Detail Destinasi" }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (destination) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === destination.id);

      if (exists) {
        return current.filter((item) => item.id !== destination.id);
      }

      return [...current, destination];
    });
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#805AD5",
          tabBarInactiveTintColor: "#A99CBD",
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            height: 65,
            paddingBottom: 8,
            paddingTop: 7,
            borderTopColor: "#EEE7FF",
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },
          tabBarBadge:
            route.name === "Favorit" && favorites.length > 0
              ? favorites.length
              : undefined,
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Beranda") {
              iconName = "home";
            } else if (route.name === "Pencarian") {
              iconName = "search";
            } else {
              iconName = "heart";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Beranda">
          {() => (
            <HomeStack favorites={favorites} toggleFavorite={toggleFavorite} />
          )}
        </Tab.Screen>

        <Tab.Screen name="Pencarian">
          {() => (
            <SearchStack
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Favorit">
          {() => (
            <FavoritesStack
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
