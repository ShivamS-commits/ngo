import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView, ImageBackground } from "react-native";

const bgImage = { 
  uri: "https://images.unsplash.com/photo-1606788075761-9fc3d0bb9d79" 
};

export default function IndividualScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [dateOfCooking, setDateOfCooking] = useState("");

  const handleSubmit = () => {
    alert(
      `Donation Details:
Full Name: ${fullName}
Email: ${email}
Pickup Address: ${pickupAddress}

Food Details:
- Name: ${foodName}
- Quantity: ${quantity}
- Date of Cooking: ${dateOfCooking}`
    );
  };

  return (
    <ImageBackground source={bgImage} style={styles.bg} imageStyle={styles.image}>
      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>Individual Donation</Text>

        {/* Donor Info */}
       <TextInput
  style={styles.input}
  placeholder="Full Name"
  value={fullName}
  onChangeText={(text) => setFullName(text.replace(/[^a-zA-Z ]/g, ""))}
/>

        <TextInput
          style={styles.input}
          placeholder="Email Address"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Pickup Address"
          multiline
          numberOfLines={3}
          value={pickupAddress}
          onChangeText={setPickupAddress}
        />

        {/* Food Details */}
        <Text style={styles.subHeading}>Food Details</Text>

       <TextInput
  style={styles.input}
  placeholder="Name of Food"
  value={foodName}
  onChangeText={(text) => setFoodName(text.replace(/[^a-zA-Z ]/g, ""))}
/>
        <TextInput
          style={styles.input}
          placeholder="Quantity (e.g., 5 meals, 10 kg)"
          value={quantity}
          onChangeText={setQuantity}
        />
        <TextInput
  style={styles.input}
  placeholder="Date of Cooking (dd - mm - yyyy)"
  value={dateOfCooking}
  onChangeText={(text) => setDateOfCooking(text.replace(/[^0-9-]/g, ""))}
/>

        <View style={{ marginTop: 20 }}>
          <Button title="Submit Donation" onPress={handleSubmit} />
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
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  subHeading: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
    padding: 12,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: "#fff",
  },
});
