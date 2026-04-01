import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, FlatList,
  StyleSheet, StatusBar, TextInput, Dimensions, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../utils/theme';
import { PRODUCTS, CATEGORIES, BANNERS } from '../data/products';
import { useApp } from '../utils/AppContext';

const { width } = Dimensions.get('window');

function StarRow({ rating, reviews }) {
  return (
    <View style={styles.starRow}>
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingNum}>{rating}</Text>
        <Ionicons name="star" size={10} color="white" />
      </View>
      <Text style={styles.reviewCount}>{(reviews / 1000).toFixed(1)}k</Text>
    </View>
  );
}

function ProductCard({ product, onPress, onWishlist, wishlisted }) {
  const disc = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  return (
    <TouchableOpacity style={styles.productCard} onPress={onPress} activeOpacity={0.92}>
      <View style={styles.imgBox}>
        <Text style={styles.productEmoji}>{product.emoji}</Text>
        {product.badge && <View style={styles.badgeBox}><Text style={styles.badgeText}>{product.badge}</Text></View>}
        <TouchableOpacity style={styles.wishBtn} onPress={onWishlist}>
          <Ionicons name={wishlisted ? 'heart' : 'heart-outline'} size={18} color={wishlisted ? COLORS.primary : COLORS.gray2} />
        </TouchableOpacity>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.brandLabel}>{product.brand}</Text>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <StarRow rating={product.rating} reviews={product.reviews} />
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price.toLocaleString('en-IN')}</Text>
          {disc > 0 && <Text style={styles.disc}>{disc}% off</Text>}
        </View>
        {disc > 0 && <Text style={styles.mrp}>₹{product.mrp.toLocaleString('en-IN')}</Text>}
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const { toggleWishlist, isWishlisted } = useApp();
  const [activeBanner, setActiveBanner] = useState(0);
  const bannerRef = useRef(null);

  const featured    = PRODUCTS.slice(0, 6);
  const trending    = PRODUCTS.filter(p => p.badge === 'Trending' || p.badge === 'Hot' || p.badge === 'Bestseller');
  const electronics = PRODUCTS.filter(p => p.category === 'electronics');
  const fashion     = PRODUCTS.filter(p => p.category === 'men' || p.category === 'women');

  const handleBannerScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveBanner(idx);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Top Bar */}
      <LinearGradient colors={[COLORS.primary, '#FF6B9D']} style={styles.topBar}>
        <TouchableOpacity style={styles.searchBar} onPress={() => navigation.navigate('Search')}>
          <Ionicons name="search" size={18} color={COLORS.gray} />
          <Text style={styles.searchPlaceholder}>Search for products, brands...</Text>
          <Ionicons name="mic" size={18} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={22} color="white" />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>

        {/* Banner Carousel */}
        <FlatList
          ref={bannerRef}
          data={BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleBannerScroll}
          keyExtractor={i => String(i.id)}
          renderItem={({ item }) => (
            <LinearGradient colors={item.bg} style={styles.banner}>
              <View style={styles.bannerText}>
                <Text style={styles.bannerSub}>LIMITED OFFER</Text>
                <Text style={styles.bannerTitle}>{item.title}</Text>
                <Text style={styles.bannerDesc}>{item.sub}</Text>
                <TouchableOpacity style={styles.bannerBtn}>
                  <Text style={styles.bannerBtnText}>Shop Now</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.bannerEmoji}>{item.emoji}</Text>
            </LinearGradient>
          )}
        />
        <View style={styles.dots}>
          {BANNERS.map((_, i) => (
            <View key={i} style={[styles.dot, i === activeBanner && styles.dotActive]} />
          ))}
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catsScroll}>
            {CATEGORIES.slice(1).map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={styles.catItem}
                onPress={() => navigation.navigate('Category', { category: cat.id, label: cat.label })}
              >
                <View style={styles.catIcon}><Text style={styles.catEmoji}>{cat.icon}</Text></View>
                <Text style={styles.catLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Flash Deal Strip */}
        <LinearGradient colors={['#fff8f0','#fff0e0']} style={styles.flashStrip}>
          <View style={styles.flashLeft}>
            <Text style={styles.flashTitle}>⚡ Flash Sale</Text>
            <Text style={styles.flashSub}>Ends in 04:23:11</Text>
          </View>
          <TouchableOpacity style={styles.flashBtn}>
            <Text style={styles.flashBtnText}>View All</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Category', { category: 'all', label: 'All Products' })}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={featured}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={i => String(i.id)}
            contentContainerStyle={{ paddingLeft: 16 }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                wishlisted={isWishlisted(item.id)}
                onPress={() => navigation.navigate('Product', { product: item })}
                onWishlist={() => toggleWishlist(item)}
              />
            )}
          />
        </View>

        {/* Ad Banner */}
        <View style={styles.adBanner}>
          <LinearGradient colors={['#1a1a2e','#16213e']} style={styles.adGrad}>
            <View style={{ flex: 1 }}>
              <Text style={styles.adLabel}>NEW ARRIVAL</Text>
              <Text style={styles.adTitle}>Latest Smartphones{'\n'}Starting ₹9,999</Text>
              <TouchableOpacity style={styles.adBtn}>
                <Text style={styles.adBtnText}>Explore</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 72 }}>📱</Text>
          </LinearGradient>
        </View>

        {/* Trending */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔥 Trending Now</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See All →</Text></TouchableOpacity>
          </View>
          <FlatList
            data={trending}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={i => String(i.id)}
            contentContainerStyle={{ paddingLeft: 16 }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                wishlisted={isWishlisted(item.id)}
                onPress={() => navigation.navigate('Product', { product: item })}
                onWishlist={() => toggleWishlist(item)}
              />
            )}
          />
        </View>

        {/* Electronics Row */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>⚡ Electronics</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Category', { category: 'electronics', label: 'Electronics' })}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={electronics}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={i => String(i.id)}
            contentContainerStyle={{ paddingLeft: 16 }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                wishlisted={isWishlisted(item.id)}
                onPress={() => navigation.navigate('Product', { product: item })}
                onWishlist={() => toggleWishlist(item)}
              />
            )}
          />
        </View>

        {/* Fashion Row */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>👗 Fashion Picks</Text>
            <TouchableOpacity><Text style={styles.seeAll}>See All →</Text></TouchableOpacity>
          </View>
          <FlatList
            data={fashion}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={i => String(i.id)}
            contentContainerStyle={{ paddingLeft: 16 }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                wishlisted={isWishlisted(item.id)}
                onPress={() => navigation.navigate('Product', { product: item })}
                onWishlist={() => toggleWishlist(item)}
              />
            )}
          />
        </View>

        {/* Services Row */}
        <View style={styles.servicesRow}>
          {[
            { icon: '🚚', title: 'Free Delivery', sub: 'On orders above ₹499' },
            { icon: '↩️', title: 'Easy Returns',  sub: '30-day return policy' },
            { icon: '🔒', title: '100% Secure',   sub: 'Safe payments' },
            { icon: '🎁', title: 'Best Offers',   sub: 'Lowest prices' },
          ].map(s => (
            <View key={s.title} style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>{s.icon}</Text>
              <Text style={styles.serviceTitle}>{s.title}</Text>
              <Text style={styles.serviceSub}>{s.sub}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const cardW = width * 0.44;
const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: COLORS.bg },
  topBar:           { paddingTop: 10, paddingBottom: 12, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  searchBar:        { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8, gap: 8 },
  searchPlaceholder:{ flex: 1, color: COLORS.gray, fontSize: 13 },
  notifBtn:         { padding: 4 },
  scroll:           { flex: 1 },
  // Banner
  banner:           { width, height: 180, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24 },
  bannerText:       { flex: 1 },
  bannerSub:        { color: 'rgba(255,255,255,0.75)', fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginBottom: 4 },
  bannerTitle:      { color: 'white', fontSize: 22, fontWeight: '800', marginBottom: 4 },
  bannerDesc:       { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginBottom: 14 },
  bannerBtn:        { backgroundColor: 'white', borderRadius: 6, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' },
  bannerBtnText:    { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
  bannerEmoji:      { fontSize: 80 },
  dots:             { flexDirection: 'row', justifyContent: 'center', paddingVertical: 8, gap: 5 },
  dot:              { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.gray3 },
  dotActive:        { width: 18, backgroundColor: COLORS.primary },
  // Categories
  section:          { marginBottom: 20 },
  sectionTitle:     { fontSize: 16, fontWeight: '700', color: COLORS.dark, paddingHorizontal: 16, marginBottom: 12 },
  sectionHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 },
  seeAll:           { color: COLORS.primary, fontSize: 13, fontWeight: '600' },
  catsScroll:       { paddingLeft: 16 },
  catItem:          { alignItems: 'center', marginRight: 16, width: 64 },
  catIcon:          { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFF0F3', alignItems: 'center', justifyContent: 'center', marginBottom: 6, borderWidth: 1, borderColor: '#FFD6DF' },
  catEmoji:         { fontSize: 26 },
  catLabel:         { fontSize: 11, color: COLORS.dark, fontWeight: '600', textAlign: 'center' },
  // Flash
  flashStrip:       { marginHorizontal: 16, borderRadius: 10, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  flashLeft:        {},
  flashTitle:       { fontSize: 16, fontWeight: '800', color: COLORS.warning },
  flashSub:         { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  flashBtn:         { backgroundColor: COLORS.warning, borderRadius: 6, paddingHorizontal: 14, paddingVertical: 7 },
  flashBtnText:     { color: 'white', fontWeight: '700', fontSize: 12 },
  // Product Card
  productCard:      { width: cardW, backgroundColor: COLORS.white, borderRadius: SIZES.radiusMd, marginRight: 12, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  imgBox:           { backgroundColor: '#F9F9FF', height: cardW * 0.9, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  productEmoji:     { fontSize: 64 },
  badgeBox:         { position: 'absolute', top: 8, left: 8, backgroundColor: COLORS.primary, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  badgeText:        { color: 'white', fontSize: 9, fontWeight: '800' },
  wishBtn:          { position: 'absolute', top: 6, right: 6, backgroundColor: 'white', borderRadius: 14, padding: 5, elevation: 2 },
  cardBody:         { padding: 10 },
  brandLabel:       { color: COLORS.gray, fontSize: 11, fontWeight: '600', marginBottom: 2 },
  productName:      { color: COLORS.dark, fontSize: 12, fontWeight: '500', marginBottom: 5, lineHeight: 17 },
  starRow:          { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  ratingBadge:      { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: COLORS.success, borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2 },
  ratingNum:        { color: 'white', fontSize: 10, fontWeight: '700' },
  reviewCount:      { color: COLORS.gray2, fontSize: 10 },
  priceRow:         { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price:            { color: COLORS.dark, fontSize: 15, fontWeight: '700' },
  disc:             { color: COLORS.primary, fontSize: 11, fontWeight: '700' },
  mrp:              { color: COLORS.gray2, fontSize: 11, textDecorationLine: 'line-through', marginTop: 1 },
  // Ad
  adBanner:         { marginHorizontal: 16, marginBottom: 20, borderRadius: 14, overflow: 'hidden' },
  adGrad:           { flexDirection: 'row', alignItems: 'center', padding: 20 },
  adLabel:          { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginBottom: 6 },
  adTitle:          { color: 'white', fontSize: 18, fontWeight: '800', marginBottom: 14, lineHeight: 26 },
  adBtn:            { backgroundColor: COLORS.primary, borderRadius: 6, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' },
  adBtnText:        { color: 'white', fontWeight: '700', fontSize: 12 },
  // Services
  servicesRow:      { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 10, gap: 8 },
  serviceCard:      { width: (width - 44) / 2, backgroundColor: 'white', borderRadius: 10, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  serviceIcon:      { fontSize: 28, marginBottom: 6 },
  serviceTitle:     { color: COLORS.dark, fontSize: 13, fontWeight: '700', marginBottom: 3 },
  serviceSub:       { color: COLORS.gray, fontSize: 10, textAlign: 'center' },
});
