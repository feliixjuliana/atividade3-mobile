import axios from 'axios';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterContact({ navigation, route }) {

  const { usuarioId } = route.params;

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

    const contato = async () => {
      axios.post(`http://localhost:3000/contatos`,{
        nome: nome,
        usuarioId: usuarioId,
        telefone: telefone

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
      <Text style={styles.title}>Novo Contato</Text>

      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome}/>
      <TextInput placeholder="Telefone" style={styles.input} value={telefone} onChangeText={setTelefone}/>

      <TouchableOpacity 
        style={styles.button}
        onPress={contato}
      >
        <Text>Salvar</Text>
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