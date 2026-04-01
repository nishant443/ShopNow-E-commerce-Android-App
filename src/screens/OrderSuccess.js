// ─── OrderSuccess.js ────────────────────────────────────────────────────────
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/theme';

export function OrderSuccess({ route, navigation }) {
  const { order } = route.params;
  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.success} />
      <LinearGradient colors={[COLORS.success, '#0f9e5c']} style={s.topArea}>
        <View style={s.successCircle}>
          <Ionicons name="checkmark" size={52} color="white" />
        </View>
        <Text style={s.successTitle}>Order Placed!</Text>
        <Text style={s.successSub}>Your order has been confirmed</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={s.body}>
        <View style={s.orderCard}>
          <View style={s.orderRow}><Text style={s.orderLabel}>Order ID</Text><Text style={s.orderVal}>{order.id}</Text></View>
          <View style={s.orderRow}><Text style={s.orderLabel}>Order Date</Text><Text style={s.orderVal}>{order.date}</Text></View>
          <View style={s.orderRow}><Text style={s.orderLabel}>Expected Delivery</Text><Text style={[s.orderVal,{color:COLORS.success,fontWeight:'700'}]}>{order.deliveryDate}</Text></View>
          <View style={s.orderRow}><Text style={s.orderLabel}>Payment</Text><Text style={s.orderVal}>{order.payment.toUpperCase()}</Text></View>
          <View style={[s.orderRow,{borderBottomWidth:0}]}><Text style={s.orderLabel}>Total Paid</Text><Text style={[s.orderVal,{fontSize:18,fontWeight:'800'}]}>₹{order.total.toLocaleString('en-IN')}</Text></View>
        </View>

        <View style={s.itemsCard}>
          <Text style={s.itemsTitle}>{order.items.length} Item{order.items.length>1?'s':''} Ordered</Text>
          {order.items.map(i => (
            <View key={i.key} style={s.itemRow}>
              <Text style={s.itemEmoji}>{i.product.emoji}</Text>
              <View style={s.itemBody}>
                <Text style={s.itemName} numberOfLines={1}>{i.product.name}</Text>
                <Text style={s.itemMeta}>Qty: {i.qty}  ·  ₹{(i.product.price*i.qty).toLocaleString('en-IN')}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={s.trackCard}>
          <Ionicons name="bicycle" size={22} color={COLORS.primary} />
          <View style={{flex:1}}>
            <Text style={s.trackTitle}>Track Your Order</Text>
            <Text style={s.trackSub}>Real-time updates will be sent to your phone</Text>
          </View>
        </View>

        <TouchableOpacity style={s.homeBtn} onPress={() => navigation.navigate('Tabs', { screen: 'Home' })}>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={s.homeBtnGrad}>
            <Text style={s.homeBtnText}>CONTINUE SHOPPING</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={s.ordersBtn} onPress={() => navigation.navigate('Orders')}>
          <Text style={s.ordersBtnText}>View All Orders</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.bg},
  topArea:{alignItems:'center',paddingTop:40,paddingBottom:36,paddingHorizontal:20},
  successCircle:{width:90,height:90,borderRadius:45,backgroundColor:'rgba(255,255,255,0.25)',alignItems:'center',justifyContent:'center',marginBottom:16,borderWidth:3,borderColor:'rgba(255,255,255,0.5)'},
  successTitle:{color:'white',fontSize:28,fontWeight:'800',marginBottom:6},
  successSub:{color:'rgba(255,255,255,0.85)',fontSize:14},
  body:{padding:16,paddingBottom:40},
  orderCard:{backgroundColor:'white',borderRadius:12,padding:16,marginBottom:12,borderWidth:1,borderColor:COLORS.border},
  orderRow:{flexDirection:'row',justifyContent:'space-between',paddingVertical:10,borderBottomWidth:1,borderBottomColor:COLORS.border},
  orderLabel:{color:COLORS.gray,fontSize:13},
  orderVal:{color:COLORS.dark,fontSize:13,fontWeight:'500'},
  itemsCard:{backgroundColor:'white',borderRadius:12,padding:16,marginBottom:12,borderWidth:1,borderColor:COLORS.border},
  itemsTitle:{fontSize:15,fontWeight:'700',color:COLORS.dark,marginBottom:12},
  itemRow:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:8,borderBottomWidth:1,borderBottomColor:COLORS.border},
  itemEmoji:{fontSize:32},
  itemBody:{flex:1},
  itemName:{color:COLORS.dark,fontSize:13,fontWeight:'500'},
  itemMeta:{color:COLORS.gray,fontSize:11,marginTop:2},
  trackCard:{backgroundColor:'white',flexDirection:'row',alignItems:'center',gap:12,borderRadius:12,padding:16,marginBottom:16,borderWidth:1,borderColor:COLORS.border},
  trackTitle:{color:COLORS.dark,fontSize:13,fontWeight:'600'},
  trackSub:{color:COLORS.gray,fontSize:11,marginTop:2},
  homeBtn:{borderRadius:10,overflow:'hidden',marginBottom:10},
  homeBtnGrad:{paddingVertical:16,alignItems:'center'},
  homeBtnText:{color:'white',fontWeight:'800',fontSize:14},
  ordersBtn:{paddingVertical:14,alignItems:'center'},
  ordersBtnText:{color:COLORS.primary,fontWeight:'700',fontSize:14},
});

export default OrderSuccess;
