import React, { useState } from 'react';
import { SafeAreaView} from 'react-native-safe-area-context';
import {View, Text,StyleSheet,TextInput, Pressable} from 'react-native'
import Flags from './components/flags'
//import { TextInput } from 'react-native/types_generated/index';
const  App = ()=>{
  const [inputValue,setinputValue]=useState('')
  const [result,setresult]=useState('')
  const priceCal=(rates)=>{
    if(!inputValue)
    {
      return(
        console.log("Enter a no")
      )
    }
        const amount=parseFloat(inputValue)
    if(isNaN(amount))
    {
      return(
        console.log('Enter Valid no')
      )
    }
    const calculateResult=amount*rates
    setresult(calculateResult)
  }
  return (
    <SafeAreaView style={styles.container}>
     <View >
        <Text style={styles.heading}>Currency Exchange Rate</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.Rupee}>₹</Text>
          <TextInput style={styles.inputRow}
            value={inputValue}
            onChangeText={setinputValue}
            keyboardType='number-pad'
            placeholder='Enter the amount'
          />
        </View>
        {result ? <Text style={styles.resultText}>Result: {result}</Text> : null}
        <View style={styles.Button}>
            <Flags onItemPressed={priceCal}/>
        </View>
        <View>
        </View>
      </View> 
    </SafeAreaView>
  );
}
export default App;
const styles=StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#000000',
    justifyContent:'flex',
    alignItems:'center',
    //paddinTop:10,
  },
  heading:{
    color :'#ffffff',
    marginTop:10,
    paddingVertical:10,
    fontSize:24,
    fontWeight:'700',
    paddingHorizontal:80
  },
  inputWrapper:{
    flexDirection:'row',
    paddingHorizontal:70,
  },
  Rupee:{
    color:'#ffffff',
    //marginRight:10,
    fontSize:24,
    paddingHorizontal:8
  },
  inputRow:{
    backgroundColor:'#ffffff60',
    color:'#000000',
    borderRadius:8,
    height:40,
    width:200,
    paddingHorizontal:10,
  },
  Button:{
    flex:1,
    margin:12,
    height:40,
    elevation:2,

  },
  resultText:{
    color: '#00FF00',
    fontSize: 30,
    fontWeight: 'bold',
    marginVertical: 10
  }
});