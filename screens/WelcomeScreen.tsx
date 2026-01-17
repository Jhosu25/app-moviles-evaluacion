import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({navigation}:any) {
  return (
    <ImageBackground
    style={styles.container}
    source={{uri:"https://4kwallpapers.com/images/walls/thumbs_3t/25078.jpg"}}>

        <Text style={{color:'black' , fontSize: 50, position:'absolute', top: 60}}>Josue Parrales</Text>

    <TouchableOpacity onPress={()=> navigation.navigate("Screen4")}
      style={styles.btnLocal}>
      <Text style={{fontSize:30, color:"white"}}>Ingresar</Text>
    </TouchableOpacity>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    btnLocal:{
        backgroundColor:"#163461ff",
        height:90,
        width:"50%",
        flexDirection:'row',
        alignItems:"center",
        borderRadius:15,
        justifyContent:"center",
        marginTop:650
  },
})