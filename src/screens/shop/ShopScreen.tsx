import React, {useEffect, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Card} from '../../components/common/Card';
import {Button} from '../../components/common/Button';
import {Coin} from '../../components/feedback/Coin';
import {PetPreview} from '../../components/pet/PetPreview';
import {KawaiiIcon} from '../../components/icons/KawaiiIcon';
import {
  CoinPack,
  ColorProduct,
  CostumeProduct,
  PRODUCTS,
  SkinProduct,
} from '../../game/constants';
import {useUserStore} from '../../store/userStore';
import {usePetStore} from '../../store/petStore';
import {buyProduct} from '../../services/iap';
import {debouncedSyncPet, debouncedSyncUser} from '../../services/sync';
import {
  formatHoursMinutes,
  isDailyAvailable,
  msUntilNextDaily,
} from '../../game/economy';

type Tab = 'skins' | 'costumes' | 'colors' | 'coins';

const TABS: {key: Tab; label: string; icon: 'shop' | 'wardrobe' | 'sparkle' | 'coin'}[] = [
  {key: 'skins', label: 'Petler', icon: 'shop'},
  {key: 'costumes', label: 'K\u0131yafet', icon: 'wardrobe'},
  {key: 'colors', label: 'Renk', icon: 'sparkle'},
  {key: 'coins', label: 'Coin', icon: 'coin'},
];

const RARITY_COLOR: Record<string, string> = {
  common: colors.grayLight,
  rare: colors.skySoft,
  epic: colors.lavenderSoft,
};
const RARITY_LABEL: Record<string, string> = {
  common: 'Normal',
  rare: 'Nadir',
  epic: 'Efsane',
};

export const ShopScreen: React.FC = () => {
  const [tab, setTab] = useState<Tab>('skins');
  const user = useUserStore(s => s.user);
  const spendCoins = useUserStore(s => s.spendCoins);
  const addCoins = useUserStore(s => s.addCoins);
  const ownSkin = useUserStore(s => s.ownSkin);
  const ownCostume = useUserStore(s => s.ownCostume);
  const ownColor = useUserStore(s => s.ownColor);
  const claimDailyBonus = useUserStore(s => s.claimDailyBonus);
  const pet = usePetStore(s => s.pet);
  const [, force] = useState(0);

  useEffect(() => {
    const id = setInterval(() => force(n => n + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!user) {
    return null;
  }

  const ownsItem = (id: string) => {
    if (tab === 'skins') {
      return user.ownedSkins.includes(id);
    }
    if (tab === 'costumes') {
      return user.ownedCostumes.includes(id);
    }
    if (tab === 'colors') {
      return user.ownedColors.includes(id);
    }
    return false;
  };

  const onBuyWithCoins = (id: string, price: number, label: string) => {
    if (!spendCoins(price, label)) {
      Alert.alert('Yetersiz coin', 'Reklam izle veya coin paketi al.');
      return;
    }
    if (tab === 'skins') {
      ownSkin(id);
    } else if (tab === 'costumes') {
      ownCostume(id);
    } else if (tab === 'colors') {
      ownColor(id);
    }
    const u = useUserStore.getState().user;
    if (u) {
      debouncedSyncUser(u);
    }
  };

  const onBuyReal = async (id: string, pack?: CoinPack) => {
    try {
      await buyProduct(id);
      if (pack) {
        const total = pack.coinReward + (pack.bonus ?? 0);
        addCoins(total, 'iap', pack.title);
        Alert.alert('Te\u015fekk\u00fcrler!', `+${total} coin eklendi.`);
      } else if (tab === 'skins') {
        ownSkin(id);
      } else if (tab === 'costumes') {
        ownCostume(id);
      } else if (tab === 'colors') {
        ownColor(id);
      }
      const u = useUserStore.getState().user;
      if (u) {
        debouncedSyncUser(u);
      }
    } catch (e: any) {
      Alert.alert('Sat\u0131n alma hatas\u0131', e?.message ?? 'Tekrar dene');
    }
  };

  const onClaimDaily = () => {
    const result = claimDailyBonus();
    if (result.success) {
      const u = useUserStore.getState().user;
      if (u) {
        debouncedSyncUser(u);
      }
      Alert.alert(
        'G\u00fcnl\u00fck Bonus',
        `+${result.amount} coin\n${result.streak}. g\u00fcn streak!`,
      );
    }
  };

  const dailyOk = isDailyAvailable(user.lastDailyAt ?? 0);
  const dailyMs = msUntilNextDaily(user.lastDailyAt ?? 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <KawaiiText variant="h1" color={colors.black}>
          {'D\u00fckkan'}
        </KawaiiText>
        <Coin amount={user.coins} />
      </View>

      <Card style={styles.dailyCard}>
        <View style={styles.dailyRow}>
          <View style={styles.dailyIconWrap}>
            <KawaiiIcon name="gift" size={36} />
          </View>
          <View style={styles.dailyText}>
            <KawaiiText variant="bodyBold" color={colors.black}>
              {'G\u00fcnl\u00fck Bonus'}
            </KawaiiText>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {dailyOk
                ? `Streak: ${user.dailyStreak ?? 0} g\u00fcn`
                : `${formatHoursMinutes(dailyMs)} sonra`}
            </KawaiiText>
          </View>
          <Button
            label={dailyOk ? 'Al' : 'Bekle'}
            variant={dailyOk ? 'primary' : 'ghost'}
            disabled={!dailyOk}
            onPress={onClaimDaily}
            style={styles.dailyBtn}
          />
        </View>
      </Card>

      <View style={styles.tabs}>
        {TABS.map(t => (
          <View key={t.key} style={styles.tabItem}>
            <Button
              label={t.label}
              variant={tab === t.key ? 'primary' : 'ghost'}
              onPress={() => setTab(t.key)}
              style={styles.tabBtn}
            />
          </View>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {tab === 'coins'
          ? (PRODUCTS.coins as readonly CoinPack[]).map(p => (
              <CoinPackCard key={p.id} pack={p} onBuy={() => onBuyReal(p.id, p)} />
            ))
          : tab === 'skins'
          ? (PRODUCTS.skins as readonly SkinProduct[]).map(p => (
              <ItemCard
                key={p.id}
                title={p.title}
                rarity={p.rarity}
                priceLabel={p.price}
                coinPrice={p.coinPrice}
                free={p.free}
                comingSoon={p.comingSoon}
                owned={ownsItem(p.id)}
                preview={<PetPreview skinId={p.id} colorId={pet?.colorId ?? null} size={84} />}
                onBuyCoins={() => p.coinPrice && onBuyWithCoins(p.id, p.coinPrice, p.title)}
                onBuyReal={() => onBuyReal(p.id)}
                onEquip={() => {
                  usePetStore.getState().setSkin(p.id);
                  const np = usePetStore.getState().pet;
                  if (np) {
                    debouncedSyncPet(np);
                  }
                }}
              />
            ))
          : tab === 'costumes'
          ? (PRODUCTS.costumes as readonly CostumeProduct[]).map(p => (
              <ItemCard
                key={p.id}
                title={p.title}
                rarity={p.rarity}
                priceLabel={p.price}
                coinPrice={p.coinPrice}
                comingSoon={p.comingSoon}
                owned={ownsItem(p.id)}
                preview={
                  <PetPreview
                    skinId={pet?.skinId}
                    colorId={pet?.colorId ?? null}
                    costumeId={p.id}
                    size={84}
                  />
                }
                onBuyCoins={() => p.coinPrice && onBuyWithCoins(p.id, p.coinPrice, p.title)}
                onBuyReal={() => onBuyReal(p.id)}
              />
            ))
          : (PRODUCTS.colors as readonly ColorProduct[]).map(p => (
              <ItemCard
                key={p.id}
                title={p.title}
                rarity={p.rarity}
                priceLabel={p.price}
                coinPrice={p.coinPrice}
                free={p.free}
                owned={ownsItem(p.id)}
                preview={<PetPreview skinId={pet?.skinId} colorId={p.id} size={84} />}
                onBuyCoins={() => p.coinPrice && onBuyWithCoins(p.id, p.coinPrice, p.title)}
                onBuyReal={() => onBuyReal(p.id)}
              />
            ))}
      </ScrollView>
    </SafeAreaView>
  );
};

interface ItemCardProps {
  title: string;
  rarity?: string;
  priceLabel: string;
  coinPrice?: number;
  free?: boolean;
  comingSoon?: boolean;
  owned: boolean;
  preview: React.ReactNode;
  onBuyCoins: () => void;
  onBuyReal: () => void;
  onEquip?: () => void;
}

const ItemCard: React.FC<ItemCardProps> = ({
  title,
  rarity,
  priceLabel,
  coinPrice,
  free,
  comingSoon,
  owned,
  preview,
  onBuyCoins,
  onBuyReal,
  onEquip,
}) => (
  <Card style={[styles.card, comingSoon && styles.locked]}>
    <View style={styles.preview}>{preview}</View>
    <View style={styles.cardBody}>
      <View style={styles.titleRow}>
        <KawaiiText variant="bodyBold">{title}</KawaiiText>
        {rarity && (
          <View style={[styles.rarityChip, {backgroundColor: RARITY_COLOR[rarity]}]}>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {RARITY_LABEL[rarity]}
            </KawaiiText>
          </View>
        )}
      </View>
      <KawaiiText variant="caption" color={colors.grayDark}>
        {comingSoon
          ? 'Yak\u0131nda'
          : owned
          ? 'Sahipsin'
          : free
          ? 'Bedava'
          : coinPrice
          ? `${coinPrice} coin / ${priceLabel}`
          : priceLabel}
      </KawaiiText>
    </View>
    {!comingSoon && !owned && (
      <View style={styles.buttons}>
        {coinPrice ? (
          <Button
            label={`${coinPrice}`}
            variant="secondary"
            onPress={onBuyCoins}
            style={styles.smallBtn}
          />
        ) : null}
        <Button
          label={priceLabel}
          variant="primary"
          onPress={onBuyReal}
          style={styles.smallBtn}
        />
      </View>
    )}
    {owned && onEquip && (
      <Button label="Giy" variant="secondary" onPress={onEquip} style={styles.smallBtn} />
    )}
  </Card>
);

const CoinPackCard: React.FC<{pack: CoinPack; onBuy: () => void}> = ({pack, onBuy}) => (
  <Card style={[styles.card, pack.best && styles.bestCard]}>
    <View style={styles.coinIconWrap}>
      <KawaiiIcon name="coin" size={56} />
      {pack.best && (
        <View style={styles.bestChip}>
          <KawaiiText variant="caption" color={colors.white}>
            {'En \u0130yi'}
          </KawaiiText>
        </View>
      )}
    </View>
    <View style={styles.cardBody}>
      <KawaiiText variant="bodyBold">{pack.title}</KawaiiText>
      {pack.bonus ? (
        <KawaiiText variant="caption" color={colors.green}>
          {`+${pack.bonus} bonus`}
        </KawaiiText>
      ) : null}
      <KawaiiText variant="caption" color={colors.grayDark}>
        {pack.price}
      </KawaiiText>
    </View>
    <Button label="Sat\u0131n al" variant="primary" onPress={onBuy} style={styles.smallBtn} />
  </Card>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xl,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  dailyCard: {
    marginBottom: spacing.md,
  },
  dailyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dailyIconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dailyText: {flex: 1, gap: spacing.xs},
  dailyBtn: {paddingHorizontal: spacing.md, minHeight: 36},
  tabs: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  tabItem: {flex: 1},
  tabBtn: {
    paddingHorizontal: spacing.xs,
  },
  list: {
    gap: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bestCard: {
    borderWidth: 2,
    borderColor: colors.butterDark,
  },
  locked: {opacity: 0.55},
  preview: {
    width: 84,
    height: 84,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  coinIconWrap: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bestChip: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.butterDark,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  cardBody: {flex: 1, gap: spacing.xs},
  titleRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap'},
  rarityChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  buttons: {gap: spacing.xs, alignItems: 'flex-end'},
  smallBtn: {paddingHorizontal: spacing.md, minHeight: 36},
});
