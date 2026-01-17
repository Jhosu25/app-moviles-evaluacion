import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Card( props : any) {
    
  return (
    <View style={styles.container}>
      <Text style={{textAlign:'center', fontSize:25}}>{props.info.titulo}</Text>

        <Image
        style={styles.img}
        source={{uri: props.info.enlaces.image}}
        ></Image>
        <Text>{props.info.descripcion}</Text>

      
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        width:400,
        margin:5,
        backgroundColor:'#4a92e4ff',
    },
    img:{
        height:200,
        width:200,
        resizeMode:'contain'
    }
})