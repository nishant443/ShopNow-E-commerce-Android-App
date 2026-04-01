import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';
import { useApp } from '../utils/AppContext';

import HomeScreen      from '../screens/HomeScreen';
import CategoryScreen  from '../screens/CategoryScreen';
import ProductScreen   from '../screens/ProductScreen';
import CartScreen      from '../screens/CartScreen';
import WishlistScreen  from '../screens/WishlistScreen';
import ProfileScreen   from '../screens/ProfileScreen';
import SearchScreen    from '../screens/SearchScreen';
import CheckoutScreen  from '../screens/CheckoutScreen';
import OrderSuccess    from '../screens/OrderSuccess';
import OrdersScreen    from '../screens/OrdersScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeTabs() {
  const { cartCount } = useApp();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray2,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Home:     focused ? 'home'          : 'home-outline',
            Category: focused ? 'grid'          : 'grid-outline',
            Wishlist: focused ? 'heart'         : 'heart-outline',
            Profile:  focused ? 'person'        : 'person-outline',
            Cart:     focused ? 'bag'           : 'bag-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home"     component={HomeScreen} />
      <Tab.Screen name="Category" component={CategoryScreen} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Cart"     component={CartScreen}
        options={{
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: styles.badge,
        }}
      />
      <Tab.Screen name="Profile"  component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs"         component={HomeTabs} />
      <Stack.Screen name="Product"      component={ProductScreen} />
      <Stack.Screen name="Search"       component={SearchScreen} />
      <Stack.Screen name="Checkout"     component={CheckoutScreen} />
      <Stack.Screen name="OrderSuccess" component={OrderSuccess} />
      <Stack.Screen name="Orders"       component={OrdersScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: 62,
    paddingBottom: 8,
    paddingTop: 6,
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  tabLabel: { fontSize: 10, fontWeight: '600' },
  badge: { backgroundColor: COLORS.primary, fontSize: 9 },
});
