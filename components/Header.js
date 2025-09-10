import { View, Text, StyleSheet } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
     <Text style={styles.header}>To-Do List</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginTop: 30,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#007AFF",
  },
});

export default Header;