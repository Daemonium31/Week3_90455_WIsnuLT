import { useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';

export default function App() {
  // State for the live counter
  const [count, setCount] = useState(0);
  
  // State for the text input field
  const [inputName, setInputName] = useState('');
  
  // States for the profile display (updates only on "Pass Value")
  const [displayName, setDisplayName] = useState('Anonymous');
  const [displayAge, setDisplayAge] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  // Function to pass values when the button is pressed
  const handlePassValue = () => {
    setDisplayName(inputName !== '' ? inputName : 'Anonymous');
    setDisplayAge(count);
  };

  return (
    <View style={styles.container}>
      <Profile name={displayName} age={displayAge} />
      
      <Counter
        value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        onChangeText={setInputName}
        value={inputName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    padding: 10,
    marginTop: 20,
    width: 200,
    textAlign: 'center'
  }
});