import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";

const AddTodo = ({ addTodo }) => {
  const [todo, setTodo] = useState("");

  const handleAddTodo = () => {
    if (todo.trim()) {
      addTodo(todo);
      setTodo("");
    }

    if (todo.trim() === "") return;
    addTodo(todo);
    setTodo("");
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Add a new to-do"
        value={todo}
        onChangeText={setTodo}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddTodo}>
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#007AFF",
    marginLeft: 10,
    borderRadius: 8,
    paddingHorizontal: 15,
    justifyContent: "center",
  },
  addText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
});

export default AddTodo;
