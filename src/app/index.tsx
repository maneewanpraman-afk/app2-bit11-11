import { Text, View, StyleSheet, FlatList } from "react-native";

import products from '@/data/products.json'

import ProductCard from '@/component/productCard'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>

      <Text style={{
        fontSize:25,


      }}>รายการสินค้า</Text>

      <FlatList
      // ข้อมูลมาจากไหน
      data={products}


      // คีย์หลักคืออะไร
      keyExtractor={(item) => item.id}


      // ใช้ u1 หน้าตาแบบไหนแสดงผล
      renderItem={({item}) => (
      <ProductCard 
        id={item.id}
        name={item.name}
        price={item.price}
        image={item.image}
        />
      )}
      style={{ width: "90%"}}
      />




    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    display:"flex",
    backgroundColor:"pink",
    padding:20,
  },
});
