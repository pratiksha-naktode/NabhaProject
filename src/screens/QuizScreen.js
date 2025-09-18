import React, { useEffect, useState, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { executeSql } from "../storage/database";
import { AuthContext } from "../context/AuthContext";

export default function QuizScreen() {
  const [question, setQuestion] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const loadQuiz = async () => {
      const res = await executeSql("SELECT * FROM quizzes LIMIT 1");
      if (res.rows._array.length > 0) setQuestion(res.rows._array[0]);
    };
    loadQuiz();
  }, []);

  const handleAnswer = async (index) => {
    if (!question) return;
    const correct = index === question.correct_index;
    await executeSql(
      "INSERT INTO progress (user_id, lesson_id, score, date) VALUES (?, ?, ?, ?)",
      [user.id, question.lesson_id, correct ? 100 : 0, new Date().toISOString()]
    );
    Alert.alert("Result", correct ? "Correct!" : "Wrong answer");
  };

  if (!question) return <Text style={{ textAlign: "center", marginTop: 50 }}>No Quiz Available</Text>;

  const options = JSON.parse(question.options);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{question.question}</Text>
      {options.map((opt, i) => (
        <TouchableOpacity key={i} style={styles.option} onPress={() => handleAnswer(i)}>
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  option: { padding: 15, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginVertical: 10 },
  optionText: { fontSize: 16 },
});
