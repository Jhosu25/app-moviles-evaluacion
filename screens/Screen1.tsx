import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import { getDatabase, ref, set } from "firebase/database";
import React, { useState } from 'react'
import { db } from '../firebase/config';

export default function Screen1() {

  const [id, setid] = useState("")
  const [monto, setmonto] = useState("")
  const [categoria, setcategoria] = useState("")
  const [descripcion, setdescripcion] = useState("")


  function guardar() {
  //const db = getDatabase();
  set(ref(db, 'productos/' + id), {
    monto: monto,
    categoria: categoria,
    descripcion:descripcion
  });
}


  return (
    <View>
      <Text>Screen1</Text>
      <TextInput
        placeholder='Ingresar id:'
        style={styles.input}
        onChangeText={(texto)=> setid(texto)}
      ></TextInput>
  
  
      <TextInput
        placeholder='Ingresar monto:'
        style={styles.input}
        onChangeText={(texto)=> setmonto(texto)}
      ></TextInput>
  
  
  <TextInput
  placeholder='Ingresar categoria:'
  style={styles.input}
  onChangeText={(texto)=>setcategoria(texto)}
  ></TextInput>
  
  <TextInput
  placeholder='Ingresar descripcion:'
  style={styles.input}
  onChangeText={(texto)=>setdescripcion(texto)}
  >
  
  </TextInput>
  
  
  <Button title='Guardar' onPress={guardar} color={'green'}></Button>
  
    </View>
  )
}

const styles = StyleSheet.create({
  input:{
      backgroundColor:'#c4b7b7',
      fontSize:20,
      margin:12,
      borderRadius:5,
    }
})