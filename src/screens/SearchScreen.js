import { useState } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import destinations from "../data/destinations";

export default function SearchScreen({ navigation }) {
  const [search, setSearch] = useState("");

  const filteredDestinations = destinations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Cari Destinasi</Text>
      <Text style={styles.subtitle}>Mau liburan ke mana hari ini?</Text>

      <TextInput
        style={styles.input}
        placeholder="Cari nama destinasi..."
        placeholderTextColor="#A99CBD"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Destinasi tidak ditemukan.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("Detail", {
                destination: item,
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.location}>📍 {item.location}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
    padding: 20,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#5B3E96",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#8B7BAE",
    marginTop: 5,
    marginBottom: 18,
  },
  input: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E5D9FA",
    marginBottom: 18,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    elevation: 2,
  },
  image: {
    width: 110,
    height: 120,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#493477",
  },
  location: {
    fontSize: 11,
    color: "#888099",
    marginTop: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#805AD5",
    marginTop: 8,
  },
  empty: {
    textAlign: "center",
    color: "#8B7BAE",
    marginTop: 30,
  },
});
