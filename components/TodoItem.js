import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TodoItem = ({ item, onComplete, onDelete }) => {
  return (
    <View style={styles.taskItem}>
        <TouchableOpacity
          onPress={() => onComplete(item.id)}
          style={{ flex: 1 }}
        >
          <Text
            style={[styles.taskText, item.completed && styles.completedTask]}
          >
            {item.text}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.deleteText}>🗑</Text>
        </TouchableOpacity>
      </View>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1,
  },
  taskText: { fontSize: 16 },
  completedTask: { textDecorationLine: "line-through", color: "gray" },
  deleteText: { fontSize: 18, color: "red" },
});

export default TodoItem;