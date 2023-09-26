import {Button, StyleSheet, TextInput, View} from "react-native"

const LoginPage = (props) => {
  return (
    <View>
      <TextInput
        style={styles.input}
      />
      <TextInput
        style={styles.input}
      />
      <Button
        title="Press me"
      />
    </View>
  )
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

export default LoginPage;
