import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function FavoritesScreen({ favorites, navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Favorites</Text>
      <Text style={styles.subtitle}>Destinasi wisata pilihanmu.</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>♡</Text>
            <Text style={styles.emptyTitle}>Belum Ada Favorit</Text>
            <Text style={styles.emptyText}>
              Tambahkan destinasi favoritmu dari halaman detail.
            </Text>
          </View>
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
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
    flexGrow: 1,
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 65,
    color: "#B69AE8",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#5B3E96",
    marginTop: 10,
  },
  emptyText: {
    fontSize: 13,
    color: "#8B7BAE",
    textAlign: "center",
    marginTop: 8,
  },
});
