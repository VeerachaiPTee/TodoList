import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [todos, setTodos] = useState([
    { id: "1", text: "Wake up", completed: false },
    { id: "2", text: "Go to market", completed: false },
    { id: "3", text: "Buy coke", completed: false }
  ]);

  // โหลดข้อมูลจาก AsyncStorage
  useEffect(() => {
    loadTasks();
  }, []);

  // บันทึก tasks ทุกครั้งที่เปลี่ยน
  useEffect(() => {
    saveTasks(todos);
  }, [todos]);

  const saveTasks = async (tasks) => {
    try {
      await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (e) {
      console.log(e);
    }
  };

  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem("tasks");
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch (e) {
      console.log(e);
    }
  };

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <View style={styles.container}>
      <Header />
      <AddTodo addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
});
