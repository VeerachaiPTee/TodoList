import {
  FlatList
} from "react-native";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, toggleTodo, deleteTodo }) => (
  <FlatList
    data={todos}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
      <TodoItem item={item} onComplete={toggleTodo} onDelete={deleteTodo} />
    )}
  />
);


export default TodoList;
