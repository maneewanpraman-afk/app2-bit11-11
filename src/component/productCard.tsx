import {View, Text, Image, StyleSheet} from 'react-native'

type ProductCardProps = {
    id: string,
    name: string,
    price: number,
    image: string
}
export default function ProductCard({id, name, price,image}:ProductCardProps){
    return(
        <View style={cardStyle.box}>

            <Image 
            source={{uri: image}} 
           style={{ width: 100 ,
            height: 100 ,
            borderRadius: 15 ,
            marginLeft: 7 ,
         }} 
         
         />
            
          <View style={cardStyle.boxx}>

            <Text style={{fontSize:18,}}>{name}</Text>



          </View>

          <View style={cardStyle.boxxx}>
               <Text style={{fontSize:18,}}>{price}</Text>
          </View>




        </View>
    )
}

const cardStyle = StyleSheet.create({
    box:{
        width:"95%",
        height:120,
        backgroundColor:"white",
        flexDirection:"row",
        margin:10,
        display:"flex",
        alignItems:"center",
        borderRadius:15,
        
    },
    boxx: {
        width: 140,
        height: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    boxxx: {
        marginLeft: 10,
        width: 70,
        height: 40,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10
    }
})