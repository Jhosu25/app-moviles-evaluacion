import { FlatList, StyleSheet, Switch, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Api from '../components/Api'


export default function ListaExternaScreen() {

  const [datos, setDatos] = useState([])
  let url = "https://jritsqmet.github.io/web-api/musica.json"

  const [horizontal, setHorizontal] = useState(false)

  useEffect(() => {
    leer()
    //console.log(datos);
  }, [ ])

  async function leer(){
          const resp = await fetch(url);
          const json = await resp.json();
      setDatos(json.musica);
  }

  return (
    <View>
      <Text>ListaExternaScreen</Text>
      <Switch value={horizontal} onValueChange={(value)=>setHorizontal(value)}></Switch>
      <FlatList
      data={datos}
      renderItem={ ({ item } :any )=> 
      <Api info={item}></Api> } 
      horizontal = {horizontal}
      //numColumns={2}
      ></FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})