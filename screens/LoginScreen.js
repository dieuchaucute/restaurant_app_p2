import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native"

import { useState, useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function LoginScreen({ navigation }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const { login } = useContext(AuthContext)

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <View style={styles.inputBox}>
        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBox}>
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => login(username, password)}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>
          Don't have account? Register
        </Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f8f9ff"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5
  },

  subtitle: {
    color: "#777",
    marginBottom: 30
  },

  inputBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 2
  },

  input: {
    height: 50
  },

  button: {
    backgroundColor: "#5A54F9",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: "#5A54F9"
  }

})