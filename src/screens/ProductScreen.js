import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  StatusBar, Dimensions, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../utils/theme';
import { useApp } from '../utils/AppContext';
import { PRODUCTS } from '../data/products';

const { width } = Dimensions.get('window');

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const [selSize,  setSelSize]  = useState('');
  const [selColor, setSelColor] = useState(product.colors[0]);
  const [qty,      setQty]      = useState(1);
  const [tab,      setTab]      = useState('details');
  const [imgIdx,   setImgIdx]   = useState(0);
  const wishlisted = isWishlisted(product.id);
  const disc = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAddToCart = () => {
    if (product.sizes[0] !== 'One Size' && product.sizes[0] !== 'Free Size' && !selSize) {
      Alert.alert('Select Size', 'Please select a size before adding to cart.');
      return;
    }
    addToCart(product, selSize || product.sizes[0], selColor, qty);
    Alert.alert('Added to Cart! 🛒', `${product.name} has been added to your cart.`, [
      { text: 'Continue Shopping', style: 'cancel' },
      { text: 'View Cart', onPress: () => navigation.navigate('Cart') },
    ]);
  };

  const handleBuyNow = () => {
    if (product.sizes[0] !== 'One Size' && product.sizes[0] !== 'Free Size' && !selSize) {
      Alert.alert('Select Size', 'Please select a size before proceeding.');
      return;
    }
    addToCart(product, selSize || product.sizes[0], selColor, qty);
    navigation.navigate('Checkout');
  };

  const similar = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.dark} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search" size={22} color={COLORS.dark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => toggleWishlist(product)}>
            <Ionicons name={wishlisted ? 'heart' : 'heart-outline'} size={22} color={wishlisted ? COLORS.primary : COLORS.dark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Cart')}>
            <Ionicons name="bag-outline" size={22} color={COLORS.dark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.galleryArea}>
          <View style={styles.mainImgBox}>
            {disc > 0 && (
              <View style={styles.discTag}>
                <Text style={styles.discTagText}>{disc}% OFF</Text>
              </View>
            )}
            <Text style={styles.mainEmoji}>{product.emoji}</Text>
          </View>
          <View style={styles.thumbRow}>
            {product.images.map((_, i) => (
              <TouchableOpacity key={i} style={[styles.thumb, i === imgIdx && styles.thumbActive]} onPress={() => setImgIdx(i)}>
                <Text style={styles.thumbEmoji}>{product.emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.brandText}>{product.brand}</Text>
          <Text style={styles.nameText}>{product.name}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingNum}>{product.rating}</Text>
              <Ionicons name="star" size={11} color="white" />
            </View>
            <Text style={styles.reviewsText}>{product.reviews.toLocaleString('en-IN')} Ratings & Reviews</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.gray2} />
          </View>

          {/* Price */}
          <View style={styles.priceSection}>
            <Text style={styles.priceMain}>₹{product.price.toLocaleString('en-IN')}</Text>
            {disc > 0 && (
              <>
                <Text style={styles.priceMrp}>₹{product.mrp.toLocaleString('en-IN')}</Text>
                <Text style={styles.priceDisc}>{disc}% off</Text>
              </>
            )}
          </View>
          {product.cod && <Text style={styles.codText}>✅ Cash on Delivery available</Text>}

          {/* Bank Offer */}
          <View style={styles.offerRow}>
            <Ionicons name="card-outline" size={16} color={COLORS.info} />
            <Text style={styles.offerText}>10% off on HDFC Bank Cards. T&C apply</Text>
          </View>
        </View>

        {/* Color Selector */}
        <View style={styles.selectorCard}>
          <Text style={styles.selectorTitle}>Color: <Text style={styles.selectorValue}>{selColor}</Text></Text>
          <View style={styles.colorRow}>
            {product.colors.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.colorChip, selColor === c && styles.colorChipActive]}
                onPress={() => setSelColor(c)}
              >
                <Text style={[styles.colorChipText, selColor === c && styles.colorChipTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Size Selector */}
        {product.sizes[0] !== 'One Size' && product.sizes[0] !== 'Free Size' && (
          <View style={styles.selectorCard}>
            <View style={styles.sizeHeader}>
              <Text style={styles.selectorTitle}>
                Size: {selSize ? <Text style={styles.selectorValue}>{selSize}</Text> : <Text style={styles.sizeRequired}>(Select Size)</Text>}
              </Text>
              <TouchableOpacity><Text style={styles.sizeGuide}>Size Guide</Text></TouchableOpacity>
            </View>
            <View style={styles.sizeRow}>
              {product.sizes.map(s => (
                <TouchableOpacity
                  key={s}
                  style={[styles.sizeChip, selSize === s && styles.sizeChipActive]}
                  onPress={() => setSelSize(s)}
                >
                  <Text style={[styles.sizeChipText, selSize === s && styles.sizeChipTextActive]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Qty */}
        <View style={styles.qtyCard}>
          <Text style={styles.selectorTitle}>Quantity</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(Math.max(1, qty - 1))}>
              <Ionicons name="remove" size={18} color={COLORS.dark} />
            </TouchableOpacity>
            <Text style={styles.qtyNum}>{qty}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(Math.min(10, qty + 1))}>
              <Ionicons name="add" size={18} color={COLORS.dark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Info */}
        <View style={styles.deliveryCard}>
          <Text style={styles.selectorTitle}>Delivery & Services</Text>
          <View style={styles.deliveryRow}>
            <Ionicons name="location-outline" size={18} color={COLORS.primary} />
            <View style={styles.deliveryBody}>
              <Text style={styles.deliveryLabel}>Delivery in {product.deliveryDays}-{product.deliveryDays + 2} days</Text>
              <Text style={styles.deliverySub}>For most cities in India</Text>
            </View>
          </View>
          <View style={styles.deliveryRow}>
            <Ionicons name="refresh-outline" size={18} color={COLORS.success} />
            <View style={styles.deliveryBody}>
              <Text style={styles.deliveryLabel}>{product.returnDays}-Day Return Policy</Text>
              <Text style={styles.deliverySub}>Easy returns and exchanges</Text>
            </View>
          </View>
          <View style={styles.deliveryRow}>
            <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.info} />
            <View style={styles.deliveryBody}>
              <Text style={styles.deliveryLabel}>100% Authentic Products</Text>
              <Text style={styles.deliverySub}>Verified seller • Brand authorized</Text>
            </View>
          </View>
        </View>

        {/* Product Tabs */}
        <View style={styles.tabCard}>
          <View style={styles.tabRow}>
            {['details', 'highlights', 'reviews'].map(t => (
              <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
                <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {tab === 'details' && (
            <Text style={styles.descText}>{product.description}</Text>
          )}
          {tab === 'highlights' && (
            <View style={styles.highlightList}>
              {product.highlights.map((h, i) => (
                <View key={i} style={styles.highlightRow}>
                  <View style={styles.bullet} />
                  <Text style={styles.highlightText}>{h}</Text>
                </View>
              ))}
            </View>
          )}
          {tab === 'reviews' && (
            <View>
              <View style={styles.reviewSummary}>
                <View style={styles.reviewBig}>
                  <Text style={styles.reviewBigNum}>{product.rating}</Text>
                  <View style={{ flexDirection: 'row', gap: 2 }}>
                    {[1,2,3,4,5].map(s => (
                      <Ionicons key={s} name="star" size={14} color={s <= Math.round(product.rating) ? COLORS.star : COLORS.gray3} />
                    ))}
                  </View>
                  <Text style={styles.reviewBigSub}>{product.reviews.toLocaleString('en-IN')} reviews</Text>
                </View>
                <View style={styles.ratingBars}>
                  {[5,4,3,2,1].map(s => {
                    const pct = s === 5 ? 60 : s === 4 ? 25 : s === 3 ? 10 : s === 2 ? 3 : 2;
                    return (
                      <View key={s} style={styles.barRow}>
                        <Text style={styles.barLabel}>{s}</Text>
                        <Ionicons name="star" size={10} color={COLORS.star} />
                        <View style={styles.barTrack}><View style={[styles.barFill, { width: `${pct}%` }]} /></View>
                        <Text style={styles.barPct}>{pct}%</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
              {/* Sample Reviews */}
              {[
                { name: 'Priya S.', rating: 5, text: 'Absolutely love this product! Great quality and fast delivery. Highly recommend to everyone.' },
                { name: 'Arjun M.', rating: 4, text: 'Good product for the price. The quality is decent. Slight color variation from photos but overall satisfied.' },
                { name: 'Sneha R.', rating: 5, text: 'Amazing! Exactly as described. Will definitely buy again. Packaging was also very neat.' },
              ].map((r, i) => (
                <View key={i} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.reviewAvatar}><Text style={styles.reviewAvatarText}>{r.name[0]}</Text></View>
                    <View>
                      <Text style={styles.reviewName}>{r.name}</Text>
                      <View style={styles.starsRow}>
                        {[1,2,3,4,5].map(s => <Ionicons key={s} name="star" size={11} color={s <= r.rating ? COLORS.star : COLORS.gray3} />)}
                      </View>
                    </View>
                    <Text style={styles.reviewVerified}>✅ Verified</Text>
                  </View>
                  <Text style={styles.reviewText}>{r.text}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Similar Products */}
        {similar.length > 0 && (
          <View style={styles.similarSection}>
            <Text style={styles.sectionTitle}>Similar Products</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {similar.map(p => {
                const d = Math.round(((p.mrp - p.price) / p.mrp) * 100);
                return (
                  <TouchableOpacity key={p.id} style={styles.simCard} onPress={() => navigation.replace('Product', { product: p })}>
                    <View style={styles.simImg}><Text style={{ fontSize: 40 }}>{p.emoji}</Text></View>
                    <Text style={styles.simName} numberOfLines={2}>{p.name}</Text>
                    <Text style={styles.simPrice}>₹{p.price.toLocaleString('en-IN')}</Text>
                    {d > 0 && <Text style={styles.simDisc}>{d}% off</Text>}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomBtns}>
        <TouchableOpacity style={styles.addCartBtn} onPress={handleAddToCart}>
          <Ionicons name="bag-add-outline" size={18} color={COLORS.secondary} />
          <Text style={styles.addCartText}>ADD TO CART</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyNowBtn} onPress={handleBuyNow}>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.buyNowGrad}>
            <Ionicons name="flash" size={18} color="white" />
            <Text style={styles.buyNowText}>BUY NOW</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: COLORS.bg },
  header:           { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 8, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  headerRight:      { flexDirection: 'row' },
  iconBtn:          { padding: 8 },
  galleryArea:      { backgroundColor: 'white', paddingBottom: 12 },
  mainImgBox:       { height: 300, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  discTag:          { position: 'absolute', top: 16, left: 16, backgroundColor: COLORS.primary, borderRadius: 4, paddingHorizontal: 10, paddingVertical: 4 },
  discTagText:      { color: 'white', fontWeight: '800', fontSize: 13 },
  mainEmoji:        { fontSize: 130 },
  thumbRow:         { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingHorizontal: 16 },
  thumb:            { width: 52, height: 52, borderRadius: 6, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.border },
  thumbActive:      { borderColor: COLORS.primary },
  thumbEmoji:       { fontSize: 28 },
  infoCard:         { backgroundColor: 'white', padding: 16, marginTop: 8 },
  brandText:        { color: COLORS.gray, fontSize: 13, fontWeight: '700', marginBottom: 4 },
  nameText:         { color: COLORS.dark, fontSize: 16, fontWeight: '600', marginBottom: 10, lineHeight: 24 },
  ratingRow:        { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  ratingBadge:      { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: COLORS.success, borderRadius: 5, paddingHorizontal: 7, paddingVertical: 3 },
  ratingNum:        { color: 'white', fontWeight: '700', fontSize: 12 },
  reviewsText:      { flex: 1, color: COLORS.gray, fontSize: 12 },
  priceSection:     { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  priceMain:        { color: COLORS.dark, fontSize: 24, fontWeight: '800' },
  priceMrp:         { color: COLORS.gray2, fontSize: 15, textDecorationLine: 'line-through' },
  priceDisc:        { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  codText:          { color: COLORS.success, fontSize: 12, marginBottom: 10 },
  offerRow:         { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#EFF6FF', borderRadius: 8, padding: 10 },
  offerText:        { color: COLORS.info, fontSize: 12, flex: 1 },
  selectorCard:     { backgroundColor: 'white', padding: 16, marginTop: 8 },
  selectorTitle:    { fontSize: 14, fontWeight: '700', color: COLORS.dark, marginBottom: 10 },
  selectorValue:    { color: COLORS.primary },
  colorRow:         { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  colorChip:        { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 7 },
  colorChipActive:  { borderColor: COLORS.primary, backgroundColor: '#FFF0F3' },
  colorChipText:    { fontSize: 12, color: COLORS.gray, fontWeight: '500' },
  colorChipTextActive: { color: COLORS.primary, fontWeight: '700' },
  sizeHeader:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sizeRequired:     { color: COLORS.primary, fontSize: 12 },
  sizeGuide:        { color: COLORS.info, fontSize: 12, fontWeight: '600' },
  sizeRow:          { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  sizeChip:         { width: 50, height: 42, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  sizeChipActive:   { borderColor: COLORS.primary, backgroundColor: '#FFF0F3' },
  sizeChipText:     { fontSize: 13, color: COLORS.gray, fontWeight: '500' },
  sizeChipTextActive: { color: COLORS.primary, fontWeight: '700' },
  qtyCard:          { backgroundColor: 'white', padding: 16, marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  qtyRow:           { flexDirection: 'row', alignItems: 'center', gap: 16 },
  qtyBtn:           { width: 34, height: 34, borderRadius: 17, borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  qtyNum:           { fontSize: 18, fontWeight: '700', color: COLORS.dark, minWidth: 28, textAlign: 'center' },
  deliveryCard:     { backgroundColor: 'white', padding: 16, marginTop: 8, gap: 14 },
  deliveryRow:      { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  deliveryBody:     {},
  deliveryLabel:    { color: COLORS.dark, fontSize: 13, fontWeight: '600' },
  deliverySub:      { color: COLORS.gray, fontSize: 11, marginTop: 2 },
  tabCard:          { backgroundColor: 'white', padding: 16, marginTop: 8 },
  tabRow:           { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: COLORS.border, marginBottom: 14 },
  tab:              { flex: 1, paddingVertical: 10, alignItems: 'center' },
  tabActive:        { borderBottomWidth: 2, borderBottomColor: COLORS.primary },
  tabText:          { fontSize: 13, color: COLORS.gray, fontWeight: '600' },
  tabTextActive:    { color: COLORS.primary },
  descText:         { color: COLORS.gray, fontSize: 13, lineHeight: 22 },
  highlightList:    { gap: 10 },
  highlightRow:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bullet:           { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary },
  highlightText:    { color: COLORS.dark, fontSize: 13 },
  reviewSummary:    { flexDirection: 'row', gap: 20, marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  reviewBig:        { alignItems: 'center', gap: 4 },
  reviewBigNum:     { fontSize: 40, fontWeight: '800', color: COLORS.dark },
  reviewBigSub:     { color: COLORS.gray, fontSize: 10, marginTop: 4 },
  ratingBars:       { flex: 1, gap: 4 },
  barRow:           { flexDirection: 'row', alignItems: 'center', gap: 5 },
  barLabel:         { color: COLORS.gray, fontSize: 11, width: 8 },
  barTrack:         { flex: 1, height: 6, backgroundColor: COLORS.gray3, borderRadius: 3, overflow: 'hidden' },
  barFill:          { height: '100%', backgroundColor: COLORS.success, borderRadius: 3 },
  barPct:           { color: COLORS.gray2, fontSize: 10, width: 28, textAlign: 'right' },
  reviewItem:       { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  reviewHeader:     { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  reviewAvatar:     { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  reviewAvatarText: { color: 'white', fontWeight: '700', fontSize: 14 },
  reviewName:       { fontWeight: '600', fontSize: 13, color: COLORS.dark },
  starsRow:         { flexDirection: 'row', gap: 1, marginTop: 2 },
  reviewVerified:   { marginLeft: 'auto', fontSize: 10, color: COLORS.success },
  reviewText:       { color: COLORS.gray, fontSize: 13, lineHeight: 20 },
  similarSection:   { backgroundColor: 'white', padding: 16, marginTop: 8 },
  sectionTitle:     { fontSize: 16, fontWeight: '700', color: COLORS.dark, marginBottom: 12 },
  simCard:          { width: 130, marginRight: 12, backgroundColor: COLORS.bg, borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  simImg:           { backgroundColor: '#F9F9FF', height: 110, alignItems: 'center', justifyContent: 'center' },
  simName:          { fontSize: 11, color: COLORS.dark, padding: 8, paddingBottom: 4, lineHeight: 16 },
  simPrice:         { fontSize: 13, fontWeight: '700', color: COLORS.dark, paddingHorizontal: 8 },
  simDisc:          { fontSize: 11, color: COLORS.primary, fontWeight: '700', paddingHorizontal: 8, paddingBottom: 8 },
  bottomBtns:       { flexDirection: 'row', backgroundColor: 'white', borderTopWidth: 1, borderTopColor: COLORS.border, padding: 12, gap: 10 },
  addCartBtn:       { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1.5, borderColor: COLORS.secondary, borderRadius: 8, paddingVertical: 13 },
  addCartText:      { color: COLORS.secondary, fontWeight: '800', fontSize: 13 },
  buyNowBtn:        { flex: 1, borderRadius: 8, overflow: 'hidden' },
  buyNowGrad:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 13 },
  buyNowText:       { color: 'white', fontWeight: '800', fontSize: 13 },
});
