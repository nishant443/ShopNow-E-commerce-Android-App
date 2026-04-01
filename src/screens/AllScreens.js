import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput,
  StyleSheet, StatusBar, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/theme';
import { PRODUCTS } from '../data/products';
import { useApp } from '../utils/AppContext';

// ─── Orders Screen ─────────────────────────────────────────────────────────
export function OrdersScreen({ navigation }) {
  const { orders } = useApp();
  if (!orders.length) return (
    <View style={os.empty}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={os.header}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={COLORS.dark} /></TouchableOpacity><Text style={os.title}>My Orders</Text><View style={{width:22}} /></View>
      <View style={os.emptyBody}>
        <Text style={{fontSize:72,marginBottom:16}}>📦</Text>
        <Text style={{fontSize:20,fontWeight:'700',color:COLORS.dark,marginBottom:8}}>No orders yet</Text>
        <Text style={{color:COLORS.gray,fontSize:14,textAlign:'center'}}>When you place an order, it will appear here.</Text>
      </View>
    </View>
  );
  return (
    <View style={os.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={os.header}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={COLORS.dark} /></TouchableOpacity><Text style={os.title}>My Orders</Text><View style={{width:22}} /></View>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        contentContainerStyle={{padding:12,gap:10}}
        renderItem={({item}) => (
          <View style={os.orderCard}>
            <View style={os.orderTop}>
              <Text style={os.orderId}>{item.id}</Text>
              <View style={os.statusBadge}><Text style={os.statusText}>{item.status}</Text></View>
            </View>
            <Text style={os.orderDate}>Ordered on {item.date}  ·  Delivery by {item.deliveryDate}</Text>
            {item.items.slice(0,2).map(i => (
              <View key={i.key} style={os.itemRow}>
                <Text style={{fontSize:28}}>{i.product.emoji}</Text>
                <View style={{flex:1}}>
                  <Text style={os.itemName} numberOfLines={1}>{i.product.name}</Text>
                  <Text style={os.itemMeta}>Qty: {i.qty}</Text>
                </View>
                <Text style={os.itemPrice}>₹{(i.product.price*i.qty).toLocaleString('en-IN')}</Text>
              </View>
            ))}
            {item.items.length > 2 && <Text style={{color:COLORS.gray,fontSize:12,marginTop:4}}>+{item.items.length - 2} more item{item.items.length - 2 > 1 ? 's' : ''}</Text>}
            <View style={os.orderBottom}>
              <Text style={os.totalText}>Total: ₹{item.total.toLocaleString('en-IN')}</Text>
              <TouchableOpacity style={os.trackBtn}><Text style={os.trackText}>Track Order</Text></TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const os = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.bg},
  empty:{flex:1,backgroundColor:'white'},
  emptyBody:{flex:1,alignItems:'center',justifyContent:'center',padding:40},
  header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',backgroundColor:'white',paddingHorizontal:16,paddingVertical:14,borderBottomWidth:1,borderBottomColor:COLORS.border},
  title:{fontSize:18,fontWeight:'700',color:COLORS.dark},
  orderCard:{backgroundColor:'white',borderRadius:12,padding:14,borderWidth:1,borderColor:COLORS.border},
  orderTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:4},
  orderId:{fontSize:12,fontWeight:'700',color:COLORS.dark},
  statusBadge:{backgroundColor:'#F0FFF4',borderRadius:50,paddingHorizontal:10,paddingVertical:3},
  statusText:{color:COLORS.success,fontSize:11,fontWeight:'700'},
  orderDate:{color:COLORS.gray,fontSize:11,marginBottom:12},
  itemRow:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:8,borderTopWidth:1,borderTopColor:COLORS.border},
  itemName:{color:COLORS.dark,fontSize:13,fontWeight:'500'},
  itemMeta:{color:COLORS.gray,fontSize:11},
  itemPrice:{color:COLORS.dark,fontWeight:'700',fontSize:13},
  orderBottom:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:10,paddingTop:10,borderTopWidth:1,borderTopColor:COLORS.border},
  totalText:{fontSize:15,fontWeight:'700',color:COLORS.dark},
  trackBtn:{borderWidth:1,borderColor:COLORS.primary,borderRadius:6,paddingHorizontal:14,paddingVertical:6},
  trackText:{color:COLORS.primary,fontSize:12,fontWeight:'700'},
});

// ─── Search Screen ─────────────────────────────────────────────────────────
export function SearchScreen({ navigation }) {
  const { toggleWishlist, isWishlisted, addToCart } = useApp();
  const [query, setQuery] = useState('');
  const [recent] = useState(['Nike shoes','Samsung phone','Biba kurta','Levi jeans']);

  const results = query.length > 1
    ? PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <View style={ss.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={ss.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color={COLORS.dark} /></TouchableOpacity>
        <TextInput
          style={ss.input}
          placeholder="Search products, brands..."
          placeholderTextColor={COLORS.gray2}
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
        {query.length > 0 && <TouchableOpacity onPress={() => setQuery('')}><Ionicons name="close-circle" size={18} color={COLORS.gray2} /></TouchableOpacity>}
      </View>

      <ScrollView>
        {query.length < 2 && (
          <View style={ss.section}>
            <Text style={ss.sectionTitle}>Recent Searches</Text>
            {recent.map(r => (
              <TouchableOpacity key={r} style={ss.recentRow} onPress={() => setQuery(r)}>
                <Ionicons name="time-outline" size={16} color={COLORS.gray2} />
                <Text style={ss.recentText}>{r}</Text>
                <Ionicons name="arrow-forward-outline" size={14} color={COLORS.gray2} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {results.length > 0 && (
          <View style={ss.results}>
            <Text style={ss.sectionTitle}>{results.length} Results for "{query}"</Text>
            {results.map(p => {
              const d = Math.round(((p.mrp-p.price)/p.mrp)*100);
              return (
                <TouchableOpacity key={p.id} style={ss.resultCard} onPress={() => navigation.navigate('Product', { product: p })}>
                  <View style={ss.resultImg}><Text style={{fontSize:40}}>{p.emoji}</Text></View>
                  <View style={ss.resultBody}>
                    <Text style={ss.resultBrand}>{p.brand}</Text>
                    <Text style={ss.resultName} numberOfLines={2}>{p.name}</Text>
                    <View style={{flexDirection:'row',alignItems:'center',gap:8,marginTop:4}}>
                      <Text style={ss.resultPrice}>₹{p.price.toLocaleString('en-IN')}</Text>
                      {d > 0 && <Text style={ss.resultDisc}>{d}% off</Text>}
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => toggleWishlist(p)}>
                    <Ionicons name={isWishlisted(p.id) ? 'heart' : 'heart-outline'} size={20} color={isWishlisted(p.id) ? COLORS.primary : COLORS.gray2} />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {query.length >= 2 && results.length === 0 && (
          <View style={ss.notFound}>
            <Text style={{fontSize:52,marginBottom:12}}>🔍</Text>
            <Text style={{fontSize:17,fontWeight:'700',color:COLORS.dark,marginBottom:6}}>No results found</Text>
            <Text style={{color:COLORS.gray,fontSize:13,textAlign:'center'}}>Try different keywords or browse our categories.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const ss = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.bg},
  header:{flexDirection:'row',alignItems:'center',gap:10,backgroundColor:'white',paddingHorizontal:12,paddingVertical:10,borderBottomWidth:1,borderBottomColor:COLORS.border},
  input:{flex:1,color:COLORS.dark,fontSize:14,backgroundColor:COLORS.bg,borderRadius:8,paddingHorizontal:12,paddingVertical:8,borderWidth:1,borderColor:COLORS.border},
  section:{backgroundColor:'white',padding:16,marginTop:8},
  sectionTitle:{fontSize:13,fontWeight:'700',color:COLORS.gray,marginBottom:12,textTransform:'uppercase',letterSpacing:0.5},
  recentRow:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:12,borderBottomWidth:1,borderBottomColor:COLORS.border},
  recentText:{flex:1,color:COLORS.dark,fontSize:14},
  results:{backgroundColor:'white',padding:16,marginTop:8},
  resultCard:{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:12,borderBottomWidth:1,borderBottomColor:COLORS.border},
  resultImg:{width:68,height:68,backgroundColor:COLORS.bg,borderRadius:8,alignItems:'center',justifyContent:'center'},
  resultBody:{flex:1},
  resultBrand:{color:COLORS.gray,fontSize:11,fontWeight:'700'},
  resultName:{color:COLORS.dark,fontSize:13,fontWeight:'500',lineHeight:18},
  resultPrice:{color:COLORS.dark,fontWeight:'700',fontSize:14},
  resultDisc:{color:COLORS.primary,fontWeight:'700',fontSize:12},
  notFound:{alignItems:'center',padding:60},
});

// ─── Wishlist Screen ────────────────────────────────────────────────────────
export function WishlistScreen({ navigation }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  if (!wishlist.length) return (
    <View style={ws.empty}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={ws.header}><Text style={ws.title}>My Wishlist</Text></View>
      <View style={ws.emptyBody}>
        <Text style={{fontSize:72,marginBottom:16}}>🤍</Text>
        <Text style={{fontSize:20,fontWeight:'700',color:COLORS.dark,marginBottom:8}}>Your wishlist is empty</Text>
        <Text style={{color:COLORS.gray,fontSize:14,textAlign:'center',marginBottom:24}}>Save items you love by tapping the heart icon.</Text>
        <TouchableOpacity style={ws.shopBtn} onPress={() => navigation.navigate('Category', { category: 'all', label: 'All Products' })}>
          <Text style={ws.shopBtnText}>DISCOVER PRODUCTS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  return (
    <View style={ws.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={ws.header}><Text style={ws.title}>My Wishlist ({wishlist.length})</Text></View>
      <FlatList
        data={wishlist}
        numColumns={2}
        keyExtractor={i => String(i.id)}
        contentContainerStyle={{padding:10,paddingBottom:80}}
        columnWrapperStyle={{justifyContent:'space-between'}}
        renderItem={({item}) => {
          const d = Math.round(((item.mrp-item.price)/item.mrp)*100);
          return (
            <TouchableOpacity style={ws.card} onPress={() => navigation.navigate('Product', {product:item})}>
              <TouchableOpacity style={ws.wishBtn} onPress={() => toggleWishlist(item)}>
                <Ionicons name="heart" size={18} color={COLORS.primary} />
              </TouchableOpacity>
              <View style={ws.imgBox}><Text style={{fontSize:52}}>{item.emoji}</Text></View>
              <View style={ws.cardBody}>
                <Text style={ws.brand}>{item.brand}</Text>
                <Text style={ws.name} numberOfLines={2}>{item.name}</Text>
                <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
                  <Text style={ws.price}>₹{item.price.toLocaleString('en-IN')}</Text>
                  {d > 0 && <Text style={ws.disc}>{d}% off</Text>}
                </View>
                <TouchableOpacity style={ws.addBtn} onPress={() => { addToCart(item, item.sizes[0], item.colors[0]); navigation.navigate('Cart'); }}>
                  <Text style={ws.addBtnText}>ADD TO CART</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const ws = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.bg},
  empty:{flex:1,backgroundColor:'white'},
  emptyBody:{flex:1,alignItems:'center',justifyContent:'center',padding:40},
  header:{backgroundColor:'white',paddingHorizontal:16,paddingVertical:14,borderBottomWidth:1,borderBottomColor:COLORS.border},
  title:{fontSize:20,fontWeight:'800',color:COLORS.dark},
  shopBtn:{backgroundColor:COLORS.primary,borderRadius:8,paddingHorizontal:28,paddingVertical:14},
  shopBtnText:{color:'white',fontWeight:'800',fontSize:14},
  card:{backgroundColor:'white',borderRadius:10,marginBottom:10,width:'48.5%',borderWidth:1,borderColor:COLORS.border,overflow:'hidden',position:'relative'},
  wishBtn:{position:'absolute',top:8,right:8,zIndex:1,backgroundColor:'white',borderRadius:14,padding:5,elevation:2},
  imgBox:{backgroundColor:'#F9F9FF',height:130,alignItems:'center',justifyContent:'center'},
  cardBody:{padding:10},
  brand:{color:COLORS.gray,fontSize:10,fontWeight:'700',marginBottom:2},
  name:{color:COLORS.dark,fontSize:12,fontWeight:'500',lineHeight:17,marginBottom:6},
  price:{color:COLORS.dark,fontWeight:'700',fontSize:14},
  disc:{color:COLORS.primary,fontSize:11,fontWeight:'700'},
  addBtn:{marginTop:8,borderWidth:1,borderColor:COLORS.primary,borderRadius:6,paddingVertical:7,alignItems:'center'},
  addBtnText:{color:COLORS.primary,fontSize:11,fontWeight:'800'},
});

// ─── Profile Screen ─────────────────────────────────────────────────────────
export function ProfileScreen({ navigation }) {
  const { user, orders, wishlist } = useApp();
  const menuItems = [
    { icon: 'bag-outline',            label: 'My Orders',      sub: `${orders.length} order${orders.length!==1?'s':''}`,  action: () => navigation.navigate('Orders') },
    { icon: 'heart-outline',          label: 'Wishlist',       sub: `${wishlist.length} saved item${wishlist.length!==1?'s':''}`, action: () => navigation.navigate('Wishlist') },
    { icon: 'location-outline',       label: 'My Addresses',   sub: 'Manage delivery addresses', action: null },
    { icon: 'card-outline',           label: 'Payment Methods',sub: 'Cards, UPI, Wallets', action: null },
    { icon: 'gift-outline',           label: 'Coupons & Offers',sub: 'View available coupons', action: null },
    { icon: 'notifications-outline',  label: 'Notifications',  sub: 'Manage your alerts', action: null },
    { icon: 'shield-checkmark-outline',label: 'Privacy Policy',sub: 'Read our privacy policy', action: null },
    { icon: 'help-circle-outline',    label: 'Help & Support', sub: '24/7 customer support', action: null },
    { icon: 'log-out-outline',        label: 'Log Out',        sub: 'Sign out of your account', action: null, danger: true },
  ];
  return (
    <View style={ps.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <ScrollView>
        {/* Profile Header */}
        <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={ps.profileBg}>
          <View style={ps.avatarBox}><Text style={ps.avatarText}>{user.avatar}</Text></View>
          <Text style={ps.userName}>{user.name}</Text>
          <Text style={ps.userEmail}>{user.email}</Text>
          <Text style={ps.userPhone}>{user.phone}</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={ps.statsRow}>
          {[
            { label: 'Orders', value: orders.length },
            { label: 'Wishlist', value: wishlist.length },
            { label: 'Reviews', value: 4 },
          ].map(stat => (
            <View key={stat.label} style={ps.statCard}>
              <Text style={ps.statVal}>{stat.value}</Text>
              <Text style={ps.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <View style={ps.menuCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[ps.menuItem, i < menuItems.length - 1 && ps.menuItemBorder]}
              onPress={item.action}
            >
              <View style={[ps.menuIcon, item.danger && ps.menuIconDanger]}>
                <Ionicons name={item.icon} size={20} color={item.danger ? COLORS.danger : COLORS.primary} />
              </View>
              <View style={ps.menuBody}>
                <Text style={[ps.menuLabel, item.danger && { color: COLORS.danger }]}>{item.label}</Text>
                <Text style={ps.menuSub}>{item.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.gray2} />
            </TouchableOpacity>
          ))}
        </View>
        <Text style={ps.version}>ShopNow v1.0.0  ·  Made with ❤️</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const ps = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.bg},
  profileBg:{paddingTop:20,paddingBottom:28,paddingHorizontal:20,alignItems:'center'},
  avatarBox:{width:74,height:74,borderRadius:37,backgroundColor:'rgba(255,255,255,0.3)',alignItems:'center',justifyContent:'center',marginBottom:10,borderWidth:3,borderColor:'rgba(255,255,255,0.6)'},
  avatarText:{color:'white',fontSize:28,fontWeight:'800'},
  userName:{color:'white',fontSize:20,fontWeight:'800',marginBottom:3},
  userEmail:{color:'rgba(255,255,255,0.85)',fontSize:13,marginBottom:2},
  userPhone:{color:'rgba(255,255,255,0.75)',fontSize:12},
  statsRow:{flexDirection:'row',backgroundColor:'white',borderBottomWidth:1,borderBottomColor:COLORS.border},
  statCard:{flex:1,alignItems:'center',paddingVertical:16,borderRightWidth:1,borderRightColor:COLORS.border},
  statVal:{fontSize:22,fontWeight:'800',color:COLORS.dark},
  statLabel:{fontSize:11,color:COLORS.gray,marginTop:3},
  menuCard:{backgroundColor:'white',marginTop:10,borderTopWidth:1,borderBottomWidth:1,borderColor:COLORS.border},
  menuItem:{flexDirection:'row',alignItems:'center',paddingHorizontal:16,paddingVertical:14,gap:12},
  menuItemBorder:{borderBottomWidth:1,borderBottomColor:COLORS.border},
  menuIcon:{width:38,height:38,borderRadius:10,backgroundColor:'#FFF0F3',alignItems:'center',justifyContent:'center'},
  menuIconDanger:{backgroundColor:'#FFF5F5'},
  menuBody:{flex:1},
  menuLabel:{color:COLORS.dark,fontSize:14,fontWeight:'600'},
  menuSub:{color:COLORS.gray,fontSize:11,marginTop:2},
  version:{textAlign:'center',color:COLORS.gray2,fontSize:11,marginTop:16},
});

export default ProfileScreen;
