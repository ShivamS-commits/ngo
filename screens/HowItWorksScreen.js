import React from "react";
import { View, Text, StyleSheet, ScrollView, ImageBackground } from "react-native";



export default function HowItWorksScreen() {
  return (
    <ImageBackground source={{ uri: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0" }} style={styles.bg} imageStyle={styles.image}>
      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>How It Works</Text>
        <Text style={styles.step}>
          1. Tell Us About Your Food{'\n'}
          Click a "Donate" button and fill out a simple form on the next page with your
          contact info and details about the meal.
        </Text>
        <Text style={styles.step}>
          2. We Arrange Pickup{'\n'}
          Our network of volunteers gets notified. We'll coordinate a convenient time to
          pick up the donation from your address.
        </Text>
        <Text style={styles.step}>
          3. You Change a Life{'\n'}
          Your donation is delivered directly to a local shelter or community in need,
          providing a warm meal and hope.
        </Text>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  image: { resizeMode: "cover" },
 overlay: {
  flexGrow: 1,
  padding: 20,
  backgroundColor: "rgba(255,255,255,0.7)", // instead of solid grey
  justifyContent: "center",
},

  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  step: { fontSize: 16, marginBottom: 12, lineHeight: 22 },
});
