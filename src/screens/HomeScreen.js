import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Language Learning App</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Lessons")}>
        <Text style={styles.btnText}>Start Lessons</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Quiz")}>
        <Text style={styles.btnText}>Take Quiz</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Progress")}>
        <Text style={styles.btnText}>My Progress</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Profile")}>
        <Text style={styles.btnText}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  button: { padding: 15, borderRadius: 10, marginVertical: 10, width: 250, alignItems: "center", backgroundColor: "#3498db" },
  btnText: { color: "#fff", fontSize: 18 },
});
