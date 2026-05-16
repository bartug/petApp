import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StyleSheet, View} from 'react-native';
import {MainTabParamList} from './types';
import {HomeScreen} from '../screens/home/HomeScreen';
import {ShopScreen} from '../screens/shop/ShopScreen';
import {WardrobeScreen} from '../screens/wardrobe/WardrobeScreen';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
import {colors, radius} from '../theme';
import {KawaiiIcon, KawaiiIconName} from '../components/icons/KawaiiIcon';

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcon =
  (name: KawaiiIconName, tint: string) =>
  ({focused}: {focused: boolean}) =>
    (
      <View
        style={[
          styles.iconWrap,
          focused && {backgroundColor: tint + '40'},
        ]}>
        <KawaiiIcon name={name} size={focused ? 26 : 22} />
      </View>
    );

export const TabNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.bar,
      tabBarLabelStyle: styles.label,
      tabBarActiveTintColor: colors.black,
      tabBarInactiveTintColor: colors.gray,
    }}>
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        title: 'Evim',
        tabBarIcon: tabIcon('home', colors.mint),
      }}
    />
    <Tab.Screen
      name="Shop"
      component={ShopScreen}
      options={{
        title: 'D\u00fckkan',
        tabBarIcon: tabIcon('shop', colors.peach),
      }}
    />
    <Tab.Screen
      name="Wardrobe"
      component={WardrobeScreen}
      options={{
        title: 'Gardrop',
        tabBarIcon: tabIcon('wardrobe', colors.lavender),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: 'Profil',
        tabBarIcon: tabIcon('profile', colors.butter),
      }}
    />
  </Tab.Navigator>
);

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 1,
    shadowRadius: 12,
    height: 70,
    paddingTop: 8,
    paddingBottom: 8,
  },
  label: {fontSize: 11, fontWeight: '600'},
  iconWrap: {
    width: 40,
    height: 32,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
