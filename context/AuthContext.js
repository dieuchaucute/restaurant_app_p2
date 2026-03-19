import { createContext, useState } from "react"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])

  // REGISTER
  const register = (username, password) => {

    if (!username || !password) {
      alert("Please fill all fields")
      return
    }

    const existed = users.find(u => u.username === username)

    if (existed) {
      alert("Username already exists!")
      return
    }

    const newUser = { username, password }
    setUsers([...users, newUser])

    alert("Register successful!")
  }

  // LOGIN
  const login = (username, password) => {

    if (!username || !password) {
      alert("Please enter username and password")
      return
    }

    const foundUser = users.find(
      u => u.username === username && u.password === password
    )

    if (!foundUser) {
      alert("Wrong username or password!")
      return
    }

    setUser(foundUser)
  }

  // LOGOUT
  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}