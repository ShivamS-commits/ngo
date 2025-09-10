import React from "react";
import { View, Text, StyleSheet, ImageBackground, Pressable, Image } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0" }}
      style={styles.bg}
      imageStyle={styles.image}
    >
      <View style={styles.brightOverlay} />

      <View style={styles.overlay}>
        
        {/* App Icon / Logo */}
        <Image 
          source={require("../assets/icon.png")} // 👈 put your StreetBites logo here
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>StreetBites</Text>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.button, styles.individualButton]}
            onPress={() => navigation.navigate("Individual")}
          >
            <Text style={styles.buttonText}>Donate as Individual</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.organizationButton]}
            onPress={() => navigation.navigate("Organization")}
          >
            <Text style={styles.buttonText}>Donate as Organization</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  image: { resizeMode: "cover" },

  brightOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },

  title: { 
    fontSize: 34, 
    fontWeight: "bold", 
    marginBottom: 20, 
    color: "#FF6B35" 
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 8,
    flex: 1,
    alignItems: "center",
  },
  individualButton: { backgroundColor: "green" },
  organizationButton: { backgroundColor: "#007bff" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600", textAlign: "center" },
});
