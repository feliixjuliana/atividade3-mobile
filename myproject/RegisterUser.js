import axios from 'axios';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function RegisterUser({ navigation }) {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

    const cadastro = async () => {
      axios.post(`http://localhost:3000/usuario`,{
        nome: nome,
        email: email,
        password: password

      })
      .then(function (response) {
        navigation.goBack()
      })
      .catch(() => {
        alert("Email ou senha incorretos.")
      })
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>

      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} value={password} onChangeText={setPassword}/>

      <TouchableOpacity 
        style={styles.button}
        onPress={cadastro}
      >
        <Text>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },
  button: {
    backgroundColor: '#f8c8dc',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  }
});