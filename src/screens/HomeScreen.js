import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import destinations from "../data/destinations";

export default function HomeScreen({ navigation }) {
  const renderDestination = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Detail", { destination: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.cardInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Explore the World</Text>
      <Text style={styles.subtitle}>Temukan destinasi liburan impianmu!</Text>

      <FlatList
        data={destinations}
        renderItem={renderDestination}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
    paddingTop: 20,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#5B3E96",
    marginHorizontal: 20,
  },
  subtitle: {
    fontSize: 14,
    color: "#8B7BAE",
    marginHorizontal: 20,
    marginTop: 5,
    marginBottom: 15,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 18,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 180,
  },
  cardInfo: {
    padding: 15,
  },
  name: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#493477",
  },
  location: {
    fontSize: 12,
    color: "#888099",
    marginTop: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#8B5CF6",
    marginTop: 10,
  },
});
