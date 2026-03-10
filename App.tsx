import React ,{ useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {

  const[mensagem, setMensagem] = useState("Clique no botão para mudar a mensagem");

  function mudarMensagem(){
    setMensagem("Você clicou no botão!");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Clique no Botão
        </Text>
      
      <Text
         style={styles.texto}>{mensagem}
      </Text>

      <Text
        style={styles.nome}> {"Enrico Albuquerque Spinardi 3ºDS"}
      </Text>

      <Button
        title="Clique aqui!"
        onPress={mudarMensagem}
        color="#db3434" 
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#027c21',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titulo:{
    fontSize: 26,
    fontWeight:'bold',
    marginBottom:20,
    fontFamily: 'Trebuchet MS',
    color: '#fff'
  },

  texto:{
    fontSize:18,
    marginBottom:20,
    fontFamily: 'Helvetica',
    color: '#fff'
  },

  nome:{
    fontSize:14,
    marginBottom:20,
    fontFamily:'Comic Sans MS',
    color: '#f0f0f0'
  },

});
