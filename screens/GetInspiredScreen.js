import React from "react";
import { View, Text, StyleSheet, ScrollView, ImageBackground } from "react-native";

const bgImage = { 
  uri: "https://images.unsplash.com/photo-1529070538774-1843cb3265df" 
};

export default function GetInspiredScreen() {
  return (
    <ImageBackground source={bgImage} style={styles.bg} imageStyle={styles.image}>
      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>Get Inspired</Text>

        <View style={styles.centerContent}>
          <View style={styles.quoteBlock}>
            <Text style={styles.quote}>
              “The best way to find yourself is to lose yourself in the service of others.”
            </Text>
            <Text style={styles.author}>— Mahatma Gandhi</Text>
          </View>

          <View style={styles.quoteBlock}>
            <Text style={styles.quote}>
              “No one has ever become poor by giving.”
            </Text>
            <Text style={styles.author}>— Anne Frank</Text>
          </View>

          <View style={styles.quoteBlock}>
            <Text style={styles.quote}>
              “We make a living by what we get, but we make a life by what we give.”
            </Text>
            <Text style={styles.author}>— Winston Churchill</Text>
          </View>
        </View>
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
  backgroundColor: "rgba(255,255,255,0.4)", // 👈 less opacity, image looks brighter
  justifyContent: "center",
  alignItems: "center",
},
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 20, 
    textAlign: "center" 
  },
  centerContent: {
    alignItems: "center", 
  },
  quoteBlock: {
    marginBottom: 30, // 👈 spacing between each quote
    alignItems: "center",
  },
  quote: {
    fontSize: 18,
    fontStyle: "italic",
    lineHeight: 26,
    textAlign: "center",
    maxWidth: 300,
  },
  author: { 
    fontSize: 16, 
    marginTop: 6,
    textAlign: "center", 
    fontWeight: "500" 
  },
});
