import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/theme';
import { useApp } from '../utils/AppContext';

export default function CartScreen({ navigation }) {
  const { cart, updateQty, removeFromCart, cartTotal, cartCount, savings } = useApp();
  const shipping  = cartTotal > 499 ? 0 : 40;
  const total     = cartTotal + shipping;

  if (cartCount === 0) return (
    <View style={styles.empty}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={styles.emptyHeader}>
        <Text style={styles.pageTitle}>My Cart</Text>
      </View>
      <View style={styles.emptyBody}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty!</Text>
        <Text style={styles.emptyText}>Add items to your cart to see them here. Explore our latest products and deals.</Text>
        <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Category', { category: 'all', label: 'All Products' })}>
          <Text style={styles.shopBtnText}>CONTINUE SHOPPING</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={styles.header}>
        <Text style={styles.pageTitle}>My Cart</Text>
        <Text style={styles.itemCount}>{cartCount} item{cartCount !== 1 ? 's' : ''}</Text>
      </View>

      {/* Free delivery strip */}
      {cartTotal < 499 && (
        <View style={styles.freeDeliveryStrip}>
          <Ionicons name="bicycle-outline" size={16} color={COLORS.success} />
          <Text style={styles.freeText}>
            Add <Text style={{ fontWeight: '700' }}>₹{499 - cartTotal}</Text> more for free delivery!
          </Text>
        </View>
      )}
      {cartTotal >= 499 && (
        <View style={[styles.freeDeliveryStrip, { backgroundColor: '#F0FFF4' }]}>
          <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
          <Text style={[styles.freeText, { color: COLORS.success }]}>🎉 Yay! Free delivery on this order</Text>
        </View>
      )}

      <FlatList
        data={cart}
        keyExtractor={i => i.key}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const disc = Math.round(((item.product.mrp - item.product.price) / item.product.mrp) * 100);
          return (
            <View style={styles.cartItem}>
              <View style={styles.itemImgBox}>
                <Text style={styles.itemEmoji}>{item.product.emoji}</Text>
              </View>
              <View style={styles.itemBody}>
                <Text style={styles.itemBrand}>{item.product.brand}</Text>
                <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
                <Text style={styles.itemMeta}>
                  {item.size !== 'One Size' && item.size !== 'Free Size' ? `Size: ${item.size}  ` : ''}
                  Color: {item.color}
                </Text>
                <View style={styles.itemPriceRow}>
                  <Text style={styles.itemPrice}>₹{(item.product.price * item.qty).toLocaleString('en-IN')}</Text>
                  {disc > 0 && <Text style={styles.itemDisc}>{disc}% off</Text>}
                </View>
                <Text style={styles.itemMrp}>MRP ₹{(item.product.mrp * item.qty).toLocaleString('en-IN')}</Text>

                <View style={styles.itemActions}>
                  {/* Qty */}
                  <View style={styles.qtyRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.key, item.qty - 1)}>
                      <Ionicons name="remove" size={14} color={COLORS.dark} />
                    </TouchableOpacity>
                    <Text style={styles.qtyNum}>{item.qty}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.key, item.qty + 1)}>
                      <Ionicons name="add" size={14} color={COLORS.dark} />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.key)}>
                    <Ionicons name="trash-outline" size={14} color={COLORS.danger} />
                    <Text style={styles.removeBtnText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
        ListFooterComponent={
          <>
            {/* Coupons */}
            <View style={styles.couponCard}>
              <Ionicons name="pricetag-outline" size={18} color={COLORS.primary} />
              <Text style={styles.couponText}>Apply Coupons / Bank Offers</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.gray2} />
            </View>

            {/* Price Breakdown */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Price Details</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Price ({cartCount} item{cartCount>1?'s':''})</Text>
                <Text style={styles.summaryVal}>₹{cart.reduce((s,i)=>s+i.product.mrp*i.qty,0).toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discount</Text>
                <Text style={[styles.summaryVal, { color: COLORS.success }]}>- ₹{savings.toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery Charges</Text>
                <Text style={[styles.summaryVal, { color: shipping === 0 ? COLORS.success : COLORS.dark }]}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalVal}>₹{total.toLocaleString('en-IN')}</Text>
              </View>
              {savings > 0 && (
                <View style={styles.savingsBanner}>
                  <Text style={styles.savingsText}>🎉 You will save ₹{savings.toLocaleString('en-IN')} on this order</Text>
                </View>
              )}
            </View>
          </>
        }
      />

      {/* Checkout Bar */}
      <View style={styles.checkoutBar}>
        <View style={styles.checkoutLeft}>
          <Text style={styles.checkoutTotal}>₹{total.toLocaleString('en-IN')}</Text>
          {savings > 0 && <Text style={styles.checkoutSaving}>Saving ₹{savings.toLocaleString('en-IN')}</Text>}
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Checkout')}>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.checkoutBtn}>
            <Text style={styles.checkoutBtnText}>PLACE ORDER</Text>
            <Ionicons name="arrow-forward" size={16} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: COLORS.bg },
  empty:            { flex: 1, backgroundColor: 'white' },
  emptyHeader:      { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  emptyBody:        { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon:        { fontSize: 80, marginBottom: 20 },
  emptyTitle:       { fontSize: 20, fontWeight: '700', color: COLORS.dark, marginBottom: 10 },
  emptyText:        { color: COLORS.gray, fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  shopBtn:          { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 28, paddingVertical: 14 },
  shopBtnText:      { color: 'white', fontWeight: '800', fontSize: 14 },
  header:           { backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  pageTitle:        { fontSize: 20, fontWeight: '800', color: COLORS.dark },
  itemCount:        { color: COLORS.gray, fontSize: 12, marginTop: 2 },
  freeDeliveryStrip:{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#F0FFF4', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  freeText:         { color: COLORS.gray, fontSize: 12 },
  cartItem:         { backgroundColor: 'white', flexDirection: 'row', padding: 14, marginTop: 8, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border },
  itemImgBox:       { width: 90, height: 110, backgroundColor: '#F9F9FF', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12, borderWidth: 1, borderColor: COLORS.border },
  itemEmoji:        { fontSize: 52 },
  itemBody:         { flex: 1 },
  itemBrand:        { color: COLORS.gray, fontSize: 11, fontWeight: '700', marginBottom: 2 },
  itemName:         { color: COLORS.dark, fontSize: 13, fontWeight: '500', lineHeight: 19, marginBottom: 5 },
  itemMeta:         { color: COLORS.gray, fontSize: 11, marginBottom: 6 },
  itemPriceRow:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemPrice:        { color: COLORS.dark, fontSize: 17, fontWeight: '800' },
  itemDisc:         { color: COLORS.primary, fontWeight: '700', fontSize: 12 },
  itemMrp:          { color: COLORS.gray2, fontSize: 11, textDecorationLine: 'line-through', marginTop: 2, marginBottom: 10 },
  itemActions:      { flexDirection: 'row', alignItems: 'center', gap: 16 },
  qtyRow:           { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: COLORS.border, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  qtyBtn:           { padding: 2 },
  qtyNum:           { fontSize: 15, fontWeight: '700', color: COLORS.dark, minWidth: 20, textAlign: 'center' },
  removeBtn:        { flexDirection: 'row', alignItems: 'center', gap: 4 },
  removeBtnText:    { color: COLORS.danger, fontSize: 12, fontWeight: '600' },
  couponCard:       { backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 14, marginTop: 8, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border },
  couponText:       { flex: 1, color: COLORS.dark, fontSize: 13, fontWeight: '600' },
  summaryCard:      { backgroundColor: 'white', padding: 16, marginTop: 8 },
  summaryTitle:     { fontSize: 16, fontWeight: '700', color: COLORS.dark, marginBottom: 14, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  summaryRow:       { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel:     { color: COLORS.gray, fontSize: 14 },
  summaryVal:       { color: COLORS.dark, fontSize: 14, fontWeight: '500' },
  totalRow:         { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 12, marginTop: 4 },
  totalLabel:       { color: COLORS.dark, fontSize: 16, fontWeight: '700' },
  totalVal:         { color: COLORS.dark, fontSize: 18, fontWeight: '800' },
  savingsBanner:    { backgroundColor: '#FFF0F3', borderRadius: 8, padding: 10, marginTop: 12 },
  savingsText:      { color: COLORS.primary, fontSize: 12, fontWeight: '600', textAlign: 'center' },
  checkoutBar:      { backgroundColor: 'white', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: COLORS.border, elevation: 10 },
  checkoutLeft:     {},
  checkoutTotal:    { fontSize: 20, fontWeight: '800', color: COLORS.dark },
  checkoutSaving:   { fontSize: 11, color: COLORS.success, fontWeight: '600' },
  checkoutBtn:      { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 22, paddingVertical: 14, borderRadius: 8 },
  checkoutBtnText:  { color: 'white', fontWeight: '800', fontSize: 14 },
});
