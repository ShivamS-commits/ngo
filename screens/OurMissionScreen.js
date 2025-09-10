import React from "react";
import { View, Text, StyleSheet, ScrollView, ImageBackground } from "react-native";

const bgImage = { 
  uri: "https://images.unsplash.com/photo-1603574670812-d24560880210" 
};

export default function OurMissionScreen() {
  return (
    <ImageBackground source={bgImage} style={styles.bg} imageStyle={styles.image}>
      {/* Bright overlay on top of image */}
      <View style={styles.brightOverlay} />

      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>Our Mission</Text>
        <Text style={styles.text}>
          At StreetBites, our mission is simple: to ensure no one goes to bed hungry. We
          leverage technology and community spirit to create a bridge between excess food
          and the millions who face food insecurity every day.
        </Text>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  image: { resizeMode: "cover" },

  // Overlay to brighten the background
  brightOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.3)", // 👈 white transparent layer makes it bright
  },

  // Centers content vertically + horizontally
  overlay: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 15, 
    textAlign: "center" 
  },
  text: { 
    fontSize: 16, 
    lineHeight: 24, 
    textAlign: "center", 
    maxWidth: 320, // keeps text in a nice readable block
  },
});
