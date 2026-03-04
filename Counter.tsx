import { Button, Text, View, StyleSheet } from "react-native";

interface iCounter {
  handleIncrement: () => void;
  handleDecrement: () => void;
  handlePassValue: () => void; 
  value: number;
}

const Counter = ({
  handleIncrement,
  handleDecrement,
  handlePassValue,
  value
}: iCounter) => {
  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>{value}</Text>
      <View style={styles.buttonContainer}>
        <Button title="INCREMENT" onPress={handleIncrement} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="DECREMENT" onPress={handleDecrement} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="PASS VALUE" onPress={handlePassValue} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  counterText: {
    marginBottom: 5,
  },
  buttonContainer: {
    marginVertical: 2, 
    width: 150,
  }
});

export default Counter;