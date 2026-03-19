import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar
} from "react-native"

import { useState, useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function RegisterScreen({ navigation }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const { register } = useContext(AuthContext)

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content"/>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Join us and start ordering 🍔
        </Text>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        {/* USERNAME */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            placeholder="Enter username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="Enter password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => register(username, password)}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* LINK */}
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#5A54F9"
  },

  header: {
    marginTop: 80,
    paddingHorizontal: 25
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold"
  },

  subtitle: {
    color: "#ddd",
    marginTop: 5
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: 40,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 25
  },

  inputBox: {
    marginBottom: 20
  },

  label: {
    marginBottom: 5,
    color: "#555"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12
  },

  button: {
    backgroundColor: "#5A54F9",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    elevation: 3
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  link: {
    textAlign: "center",
    marginTop: 20,
    color: "#5A54F9"
  }

})