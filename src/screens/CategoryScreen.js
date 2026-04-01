import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, TextInput, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useApp } from '../utils/AppContext';

const SORT_OPTIONS = [
  { key: 'popular',   label: 'Popularity' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc',label: 'Price: High to Low' },
  { key: 'rating',    label: 'Customer Rating' },
  { key: 'discount',  label: 'Better Discount' },
];

export default function CategoryScreen({ route, navigation }) {
  const { category = 'all', label = 'All Products' } = route?.params || {};
  const { toggleWishlist, isWishlisted } = useApp();
  const [search, setSearch]     = useState('');
  const [selCat, setSelCat]     = useState(category);
  const [sortBy, setSortBy]     = useState('popular');
  const [showSort, setShowSort] = useState(false);
  const [viewGrid, setViewGrid] = useState(true);
  const [maxPrice, setMaxPrice] = useState(200000);

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (selCat !== 'all') list = list.filter(p => p.category === selCat);
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    );
    list = list.filter(p => p.price <= maxPrice);
    switch (sortBy) {
      case 'price_asc':  return [...list].sort((a,b) => a.price - b.price);
      case 'price_desc': return [...list].sort((a,b) => b.price - a.price);
      case 'rating':     return [...list].sort((a,b) => b.rating - a.rating);
      case 'discount':   return [...list].sort((a,b) => (b.mrp-b.price)/b.mrp - (a.mrp-a.price)/a.mrp);
      default:           return [...list].sort((a,b) => b.reviews - a.reviews);
    }
  }, [selCat, search, sortBy, maxPrice]);

  const renderProduct = ({ item }) => {
    const disc = Math.round(((item.mrp - item.price) / item.mrp) * 100);
    const w = isWishlisted(item.id);
    return (
      <TouchableOpacity
        style={[styles.card, viewGrid && styles.cardGrid]}
        onPress={() => navigation.navigate('Product', { product: item })}
        activeOpacity={0.9}
      >
        <View style={[styles.imgBox, viewGrid && styles.imgBoxGrid]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
          {item.badge && <View style={styles.badge}><Text style={styles.badgeText}>{item.badge}</Text></View>}
          <TouchableOpacity style={styles.wishBtn} onPress={() => toggleWishlist(item)}>
            <Ionicons name={w ? 'heart' : 'heart-outline'} size={16} color={w ? COLORS.primary : COLORS.gray2} />
          </TouchableOpacity>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <View style={styles.ratingBox}>
              <Text style={styles.ratingNum}>{item.rating}</Text>
              <Ionicons name="star" size={9} color="white" />
            </View>
            <Text style={styles.reviews}>{(item.reviews/1000).toFixed(1)}k</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{item.price.toLocaleString('en-IN')}</Text>
            {disc > 0 && <Text style={styles.disc}>{disc}% off</Text>}
          </View>
          <Text style={styles.mrp}>₹{item.mrp.toLocaleString('en-IN')}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.dark} />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color={COLORS.gray2} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search in products..."
            placeholderTextColor={COLORS.gray2}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={COLORS.gray2} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category chips */}
      <View style={styles.catsRow}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.catChip, selCat === item.id && styles.catChipActive]}
              onPress={() => setSelCat(item.id)}
            >
              <Text style={styles.catIcon}>{item.icon}</Text>
              <Text style={[styles.catLabel, selCat === item.id && styles.catLabelActive]}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <Text style={styles.resultCount}>{filtered.length} Products</Text>
        <View style={styles.toolActions}>
          <TouchableOpacity style={styles.toolBtn} onPress={() => setShowSort(true)}>
            <Ionicons name="funnel-outline" size={16} color={COLORS.dark} />
            <Text style={styles.toolBtnText}>Sort</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn} onPress={() => setViewGrid(!viewGrid)}>
            <Ionicons name={viewGrid ? 'list-outline' : 'grid-outline'} size={16} color={COLORS.dark} />
            <Text style={styles.toolBtnText}>{viewGrid ? 'List' : 'Grid'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Products */}
      <FlatList
        data={filtered}
        key={viewGrid ? 'grid' : 'list'}
        numColumns={viewGrid ? 2 : 1}
        keyExtractor={i => String(i.id)}
        contentContainerStyle={styles.list}
        columnWrapperStyle={viewGrid ? styles.row : null}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptyText}>Try a different category or search term</Text>
          </View>
        }
        renderItem={renderProduct}
      />

      {/* Sort Modal */}
      <Modal visible={showSort} transparent animationType="slide" onRequestClose={() => setShowSort(false)}>
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setShowSort(false)}>
          <View style={styles.sortSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Sort By</Text>
            {SORT_OPTIONS.map(opt => (
              <TouchableOpacity
                key={opt.key}
                style={styles.sortOption}
                onPress={() => { setSortBy(opt.key); setShowSort(false); }}
              >
                <Text style={[styles.sortText, sortBy === opt.key && styles.sortTextActive]}>{opt.label}</Text>
                {sortBy === opt.key && <Ionicons name="checkmark" size={18} color={COLORS.primary} />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: COLORS.bg },
  header:         { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: 'white', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  backBtn:        { padding: 4 },
  searchBox:      { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: COLORS.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: COLORS.border },
  searchInput:    { flex: 1, color: COLORS.dark, fontSize: 13 },
  catsRow:        { backgroundColor: 'white', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  catChip:        { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border },
  catChipActive:  { backgroundColor: '#FFF0F3', borderColor: COLORS.primary },
  catIcon:        { fontSize: 14 },
  catLabel:       { fontSize: 12, color: COLORS.gray, fontWeight: '600' },
  catLabelActive: { color: COLORS.primary },
  toolbar:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 10, marginTop: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  resultCount:    { color: COLORS.gray, fontSize: 12 },
  toolActions:    { flexDirection: 'row', gap: 14 },
  toolBtn:        { flexDirection: 'row', alignItems: 'center', gap: 4 },
  toolBtnText:    { color: COLORS.dark, fontSize: 12, fontWeight: '600' },
  list:           { padding: 10, paddingBottom: 80 },
  row:            { justifyContent: 'space-between' },
  card:           { backgroundColor: 'white', borderRadius: 10, marginBottom: 10, flexDirection: 'row', borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  cardGrid:       { flexDirection: 'column', width: '48.5%' },
  imgBox:         { width: 100, backgroundColor: '#F9F9FF', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  imgBoxGrid:     { width: '100%', height: 150 },
  emoji:          { fontSize: 48 },
  badge:          { position: 'absolute', top: 6, left: 6, backgroundColor: COLORS.primary, borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2 },
  badgeText:      { color: 'white', fontSize: 8, fontWeight: '800' },
  wishBtn:        { position: 'absolute', top: 6, right: 6, backgroundColor: 'white', borderRadius: 12, padding: 4, elevation: 2 },
  cardBody:       { flex: 1, padding: 10 },
  brand:          { color: COLORS.gray, fontSize: 10, fontWeight: '700', marginBottom: 2 },
  name:           { color: COLORS.dark, fontSize: 12, fontWeight: '500', lineHeight: 17, marginBottom: 6 },
  ratingRow:      { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  ratingBox:      { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: COLORS.success, borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2 },
  ratingNum:      { color: 'white', fontSize: 10, fontWeight: '700' },
  reviews:        { color: COLORS.gray2, fontSize: 10 },
  priceRow:       { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price:          { color: COLORS.dark, fontSize: 14, fontWeight: '700' },
  disc:           { color: COLORS.primary, fontSize: 11, fontWeight: '700' },
  mrp:            { color: COLORS.gray2, fontSize: 10, textDecorationLine: 'line-through' },
  empty:          { alignItems: 'center', paddingVertical: 60 },
  emptyIcon:      { fontSize: 52, marginBottom: 12 },
  emptyTitle:     { fontSize: 17, fontWeight: '700', color: COLORS.dark, marginBottom: 6 },
  emptyText:      { color: COLORS.gray, fontSize: 13 },
  overlay:        { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sortSheet:      { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  sheetHandle:    { width: 36, height: 4, backgroundColor: COLORS.gray3, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  sheetTitle:     { fontSize: 16, fontWeight: '700', color: COLORS.dark, marginBottom: 14 },
  sortOption:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  sortText:       { color: COLORS.gray, fontSize: 14 },
  sortTextActive: { color: COLORS.primary, fontWeight: '700' },
});
