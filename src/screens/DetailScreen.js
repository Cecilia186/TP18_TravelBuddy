import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function DetailScreen({
  route,
  navigation,
  favorites = [],
  toggleFavorite,
}) {
  const { destination } = route.params;

  const isFavorite = favorites.some((item) => item.id === destination.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: destination.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{destination.name}</Text>
        <Text style={styles.location}>{destination.location}</Text>
        <Text style={styles.price}>{destination.price}</Text>

        <Text style={styles.description}>{destination.description}</Text>

        <TouchableOpacity
          style={[styles.favoriteButton, isFavorite && styles.removeButton]}
          onPress={() => toggleFavorite && toggleFavorite(destination)}
        >
          <Text style={styles.favoriteText}>
            {isFavorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },
  image: {
    width: "100%",
    height: 260,
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#5B3E96",
  },
  location: {
    fontSize: 15,
    color: "#8A7AA8",
    marginTop: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#805AD5",
    marginTop: 15,
  },
  description: {
    fontSize: 15,
    color: "#514765",
    lineHeight: 24,
    marginTop: 18,
  },
  favoriteButton: {
    backgroundColor: "#805AD5",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25,
  },
  removeButton: {
    backgroundColor: "#D98A9A",
  },
  favoriteText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  backButton: {
    borderWidth: 1,
    borderColor: "#805AD5",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },
  backText: {
    color: "#805AD5",
    fontWeight: "bold",
  },
});
