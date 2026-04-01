import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, StatusBar, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/theme';
import { useApp } from '../utils/AppContext';

const PAYMENT_METHODS = [
  { id: 'upi',   label: 'UPI',               icon: '📲', sub: 'Google Pay, PhonePe, Paytm' },
  { id: 'card',  label: 'Credit/Debit Card',  icon: '💳', sub: 'Visa, Mastercard, Amex' },
  { id: 'cod',   label: 'Cash on Delivery',   icon: '💵', sub: 'Pay when delivered' },
  { id: 'nb',    label: 'Net Banking',         icon: '🏦', sub: 'All major banks supported' },
];

export default function CheckoutScreen({ navigation }) {
  const { cart, cartTotal, placeOrder } = useApp();
  const [step,    setStep]    = useState(1); // 1=address 2=payment 3=review
  const [name,    setName]    = useState('Rahul Sharma');
  const [phone,   setPhone]   = useState('98765 43210');
  const [pincode, setPincode] = useState('400001');
  const [address, setAddress] = useState('123, Marine Drive, Churchgate');
  const [city,    setCity]    = useState('Mumbai');
  const [state,   setState]   = useState('Maharashtra');
  const [payment, setPayment] = useState('upi');
  const [upiId,   setUpiId]   = useState('');

  const shipping = cartTotal > 499 ? 0 : 40;
  const total    = cartTotal + shipping;

  const handleOrder = () => {
    if (!name || !phone || !address || !pincode) {
      Alert.alert('Incomplete Details', 'Please fill all address fields.');
      return;
    }
    const order = placeOrder(
      { name, phone, pincode, address, city, state },
      payment
    );
    navigation.replace('OrderSuccess', { order });
  };

  const StepHeader = () => (
    <View style={styles.stepRow}>
      {[1, 2, 3].map(s => (
        <React.Fragment key={s}>
          <View style={styles.stepItem}>
            <View style={[styles.stepCircle, step >= s && styles.stepCircleActive, step > s && styles.stepCircleDone]}>
              {step > s
                ? <Ionicons name="checkmark" size={14} color="white" />
                : <Text style={[styles.stepNum, step >= s && styles.stepNumActive]}>{s}</Text>
              }
            </View>
            <Text style={[styles.stepLabel, step >= s && styles.stepLabelActive]}>
              {['Address', 'Payment', 'Review'][s - 1]}
            </Text>
          </View>
          {s < 3 && <View style={[styles.stepLine, step > s && styles.stepLineActive]} />}
        </React.Fragment>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 22 }} />
      </View>

      <StepHeader />

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* STEP 1: ADDRESS */}
        {step === 1 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📍 Delivery Address</Text>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter full name" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Mobile Number *</Text>
              <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="10-digit mobile number" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Pincode *</Text>
              <TextInput style={styles.input} value={pincode} onChangeText={setPincode} keyboardType="numeric" maxLength={6} placeholder="6-digit pincode" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Address *</Text>
              <TextInput style={[styles.input, styles.inputMulti]} value={address} onChangeText={setAddress} multiline numberOfLines={3} placeholder="House no, Building, Street, Area" />
            </View>
            <View style={styles.formRow}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>City</Text>
                <TextInput style={styles.input} value={city} onChangeText={setCity} />
              </View>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>State</Text>
                <TextInput style={styles.input} value={state} onChangeText={setState} />
              </View>
            </View>
          </View>
        )}

        {/* STEP 2: PAYMENT */}
        {step === 2 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>💳 Payment Method</Text>
            {PAYMENT_METHODS.map(m => (
              <TouchableOpacity key={m.id} style={[styles.payOption, payment === m.id && styles.payOptionActive]} onPress={() => setPayment(m.id)}>
                <View style={[styles.radio, payment === m.id && styles.radioActive]}>
                  {payment === m.id && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.payIcon}>{m.icon}</Text>
                <View style={styles.payBody}>
                  <Text style={styles.payLabel}>{m.label}</Text>
                  <Text style={styles.paySub}>{m.sub}</Text>
                </View>
              </TouchableOpacity>
            ))}
            {payment === 'upi' && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>UPI ID</Text>
                <TextInput style={styles.input} value={upiId} onChangeText={setUpiId} placeholder="yourname@upi" keyboardType="email-address" />
              </View>
            )}
            <View style={styles.secureRow}>
              <Ionicons name="shield-checkmark" size={16} color={COLORS.success} />
              <Text style={styles.secureText}>100% Secure Payments with 256-bit SSL encryption</Text>
            </View>
          </View>
        )}

        {/* STEP 3: REVIEW */}
        {step === 3 && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📋 Order Review</Text>
              {cart.map(item => (
                <View key={item.key} style={styles.reviewItem}>
                  <Text style={styles.reviewEmoji}>{item.product.emoji}</Text>
                  <View style={styles.reviewBody}>
                    <Text style={styles.reviewName} numberOfLines={1}>{item.product.name}</Text>
                    <Text style={styles.reviewMeta}>Qty: {item.qty}  ·  Size: {item.size}  ·  Color: {item.color}</Text>
                  </View>
                  <Text style={styles.reviewPrice}>₹{(item.product.price * item.qty).toLocaleString('en-IN')}</Text>
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>📍 Delivering To</Text>
              <Text style={styles.addressText}>{name}</Text>
              <Text style={styles.addressSub}>{address}, {city}, {state} - {pincode}</Text>
              <Text style={styles.addressSub}>📞 +91 {phone}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>💳 Payment</Text>
              <Text style={styles.payMethodText}>{PAYMENT_METHODS.find(m => m.id === payment)?.icon} {PAYMENT_METHODS.find(m => m.id === payment)?.label}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>💰 Price Summary</Text>
              <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Total Amount</Text><Text style={styles.summaryVal}>₹{cartTotal.toLocaleString('en-IN')}</Text></View>
              <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Delivery</Text><Text style={[styles.summaryVal, { color: shipping === 0 ? COLORS.success : COLORS.dark }]}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</Text></View>
              <View style={[styles.summaryRow, { marginTop: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.border }]}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.dark }}>Grand Total</Text>
                <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.dark }}>₹{total.toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomBar}>
        {step < 3
          ? <TouchableOpacity style={styles.nextBtn} onPress={() => setStep(step + 1)}>
              <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.nextGrad}>
                <Text style={styles.nextText}>{step === 1 ? 'CONTINUE TO PAYMENT' : 'REVIEW ORDER'}</Text>
                <Ionicons name="arrow-forward" size={16} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          : <TouchableOpacity style={styles.nextBtn} onPress={handleOrder}>
              <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.nextGrad}>
                <Ionicons name="shield-checkmark" size={16} color="white" />
                <Text style={styles.nextText}>PLACE ORDER  ·  ₹{total.toLocaleString('en-IN')}</Text>
              </LinearGradient>
            </TouchableOpacity>
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: COLORS.bg },
  header:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  headerTitle:    { fontSize: 18, fontWeight: '700', color: COLORS.dark },
  stepRow:        { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  stepItem:       { alignItems: 'center', gap: 4 },
  stepCircle:     { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: COLORS.gray3, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
  stepCircleActive:{ borderColor: COLORS.primary },
  stepCircleDone: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  stepNum:        { fontSize: 12, fontWeight: '700', color: COLORS.gray2 },
  stepNumActive:  { color: COLORS.primary },
  stepLabel:      { fontSize: 10, color: COLORS.gray2, fontWeight: '600' },
  stepLabelActive:{ color: COLORS.primary },
  stepLine:       { flex: 1, height: 2, backgroundColor: COLORS.gray3, marginBottom: 14 },
  stepLineActive: { backgroundColor: COLORS.primary },
  card:           { backgroundColor: 'white', margin: 8, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  cardTitle:      { fontSize: 15, fontWeight: '700', color: COLORS.dark, marginBottom: 16 },
  formGroup:      { marginBottom: 12 },
  formRow:        { flexDirection: 'row', gap: 10 },
  label:          { color: COLORS.gray, fontSize: 12, fontWeight: '600', marginBottom: 5 },
  input:          { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, color: COLORS.dark, fontSize: 14 },
  inputMulti:     { height: 80, textAlignVertical: 'top' },
  payOption:      { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.border, marginBottom: 10 },
  payOptionActive:{ borderColor: COLORS.primary, backgroundColor: '#FFF0F3' },
  radio:          { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.gray2, alignItems: 'center', justifyContent: 'center' },
  radioActive:    { borderColor: COLORS.primary },
  radioDot:       { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  payIcon:        { fontSize: 22 },
  payBody:        { flex: 1 },
  payLabel:       { color: COLORS.dark, fontSize: 14, fontWeight: '600' },
  paySub:         { color: COLORS.gray, fontSize: 11, marginTop: 1 },
  secureRow:      { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8, backgroundColor: '#F0FFF4', borderRadius: 8, padding: 10 },
  secureText:     { color: COLORS.success, fontSize: 11, flex: 1 },
  reviewItem:     { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  reviewEmoji:    { fontSize: 36 },
  reviewBody:     { flex: 1 },
  reviewName:     { color: COLORS.dark, fontSize: 13, fontWeight: '500' },
  reviewMeta:     { color: COLORS.gray, fontSize: 11, marginTop: 3 },
  reviewPrice:    { color: COLORS.dark, fontWeight: '700', fontSize: 14 },
  addressText:    { color: COLORS.dark, fontSize: 14, fontWeight: '600', marginBottom: 4 },
  addressSub:     { color: COLORS.gray, fontSize: 13, marginBottom: 3 },
  payMethodText:  { color: COLORS.dark, fontSize: 14 },
  summaryRow:     { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel:   { color: COLORS.gray, fontSize: 14 },
  summaryVal:     { color: COLORS.dark, fontSize: 14, fontWeight: '500' },
  bottomBar:      { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', padding: 12, borderTopWidth: 1, borderTopColor: COLORS.border },
  nextBtn:        { borderRadius: 10, overflow: 'hidden' },
  nextGrad:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16 },
  nextText:       { color: 'white', fontWeight: '800', fontSize: 14 },
});
