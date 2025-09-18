import React, { useEffect, useState } from "react";
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import { executeSql } from "../storage/database";
import { useNavigation } from "@react-navigation/native";

export default function LessonsListScreen() {
  const [lessons, setLessons] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const loadLessons = async () => {
      const res = await executeSql("SELECT * FROM lessons");
      setLessons(res.rows._array);
    };
    loadLessons();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={lessons}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("LessonDetail", { lesson: item })}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.content}>{item.content.slice(0, 50)}...</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: { backgroundColor: "#f1f1f1", padding: 15, borderRadius: 8, marginVertical: 8 },
  title: { fontSize: 18, fontWeight: "bold" },
  content: { marginTop: 5, color: "#555" },
});
