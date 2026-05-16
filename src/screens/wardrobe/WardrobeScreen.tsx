import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Card} from '../../components/common/Card';
import {PetPreview} from '../../components/pet/PetPreview';
import {KawaiiIcon, KawaiiIconName} from '../../components/icons/KawaiiIcon';
import {usePetStore} from '../../store/petStore';
import {useUserStore} from '../../store/userStore';
import {PRODUCTS} from '../../game/constants';
import {debouncedSyncPet} from '../../services/sync';

type Tab = 'skin' | 'costume' | 'color';

const TABS: {key: Tab; label: string; icon: KawaiiIconName}[] = [
  {key: 'skin', label: 'Pet', icon: 'shop'},
  {key: 'costume', label: 'K\u0131yafet', icon: 'wardrobe'},
  {key: 'color', label: 'Arka Plan', icon: 'sparkle'},
];

export const WardrobeScreen: React.FC = () => {
  const pet = usePetStore(s => s.pet);
  const setSkin = usePetStore(s => s.setSkin);
  const setCostume = usePetStore(s => s.setCostume);
  const setColor = usePetStore(s => s.setColor);
  const user = useUserStore(s => s.user);
  const [tab, setTab] = useState<Tab>('costume');

  if (!pet || !user) {
    return null;
  }

  const apply = () => {
    const next = usePetStore.getState().pet;
    if (next) {
      debouncedSyncPet(next);
    }
  };

  const renderSkins = () => {
    const items = PRODUCTS.skins.filter(s => !s.comingSoon);
    return (
      <View style={styles.grid}>
        {items.map(s => {
          const owned = s.free === true || user.ownedSkins.includes(s.id);
          const selected = pet.skinId === s.id;
          return (
            <Pressable
              key={s.id}
              disabled={!owned}
              onPress={() => {
                setSkin(s.id);
                apply();
              }}
              style={[
                styles.gridItem,
                selected && styles.gridItemSelected,
                !owned && styles.locked,
              ]}>
              <PetPreview skinId={s.id} colorId={null} size={72} background={false} />
              <KawaiiText variant="caption" color={colors.grayDark} align="center">
                {s.title}
              </KawaiiText>
              {!owned && (
                <View style={styles.lockBadge}>
                  <KawaiiText variant="caption" color={colors.white}>
                    {`${s.coinPrice ?? '?'}`}
                  </KawaiiText>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    );
  };

  const renderCostumes = () => {
    const groups = ['hat', 'face', 'neck', 'back', 'mouth'] as const;
    const labels: Record<(typeof groups)[number], string> = {
      hat: '\u015eapka',
      face: 'G\u00f6zl\u00fck',
      neck: 'Boyun',
      back: 'Kanat',
      mouth: 'A\u011f\u0131z',
    };
    return (
      <>
        <Pressable
          onPress={() => {
            setCostume(null);
            apply();
          }}
          style={[styles.removeBtn, pet.costumeId == null && styles.gridItemSelected]}>
          <KawaiiText variant="bodyBold" color={colors.grayDark}>
            {'\u00c7\u0131kar'}
          </KawaiiText>
        </Pressable>
        {groups.map(g => {
          const items = PRODUCTS.costumes.filter(c => c.category === g && !c.comingSoon);
          if (items.length === 0) {
            return null;
          }
          return (
            <View key={g} style={styles.section}>
              <KawaiiText variant="bodyBold" color={colors.black} style={styles.sectionTitle}>
                {labels[g]}
              </KawaiiText>
              <View style={styles.grid}>
                {items.map(c => {
                  const owned = user.ownedCostumes.includes(c.id);
                  const selected = pet.costumeId === c.id;
                  return (
                    <Pressable
                      key={c.id}
                      disabled={!owned}
                      onPress={() => {
                        setCostume(c.id);
                        apply();
                      }}
                      style={[
                        styles.gridItem,
                        selected && styles.gridItemSelected,
                        !owned && styles.locked,
                      ]}>
                      <PetPreview
                        skinId={pet.skinId}
                        colorId={null}
                        costumeId={c.id}
                        size={72}
                        background={false}
                      />
                      <KawaiiText variant="caption" color={colors.grayDark} align="center">
                        {c.title}
                      </KawaiiText>
                      {!owned && (
                        <View style={styles.lockBadge}>
                          <KawaiiText variant="caption" color={colors.white}>
                            {`${c.coinPrice ?? '?'}`}
                          </KawaiiText>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}
      </>
    );
  };

  const renderColors = () => {
    const items = PRODUCTS.colors;
    return (
      <View style={styles.grid}>
        <Pressable
          onPress={() => {
            setColor(null);
            apply();
          }}
          style={[
            styles.colorSwatch,
            {backgroundColor: colors.grayLight},
            pet.colorId == null && styles.gridItemSelected,
          ]}>
          <KawaiiText variant="caption" color={colors.grayDark}>
            Yok
          </KawaiiText>
        </Pressable>
        {items.map(c => {
          const owned = c.free === true || user.ownedColors.includes(c.id);
          const selected = pet.colorId === c.id;
          return (
            <Pressable
              key={c.id}
              disabled={!owned}
              onPress={() => {
                setColor(c.id);
                apply();
              }}
              style={[
                styles.colorSwatch,
                {backgroundColor: c.hex},
                selected && styles.gridItemSelected,
                !owned && styles.locked,
              ]}>
              <KawaiiText variant="caption" color={colors.black} align="center">
                {c.title}
              </KawaiiText>
              {!owned && (
                <View style={styles.lockBadge}>
                  <KawaiiText variant="caption" color={colors.white}>
                    {`${c.coinPrice ?? '?'}`}
                  </KawaiiText>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KawaiiText variant="h1" color={colors.black} style={styles.title}>
        Gardrop
      </KawaiiText>

      <Card style={styles.previewCard}>
        <PetPreview
          skinId={pet.skinId}
          colorId={pet.colorId}
          costumeId={pet.costumeId}
          size={140}
        />
        <View style={styles.previewInfo}>
          <KawaiiText variant="bodyBold" color={colors.black}>
            {pet.name}
          </KawaiiText>
          <KawaiiText variant="caption" color={colors.grayDark}>
            {summary(pet.skinId, pet.costumeId, pet.colorId)}
          </KawaiiText>
        </View>
      </Card>

      <View style={styles.tabs}>
        {TABS.map(t => (
          <Pressable
            key={t.key}
            onPress={() => setTab(t.key)}
            style={[styles.tabItem, tab === t.key && styles.tabActive]}>
            <KawaiiIcon name={t.icon} size={22} />
            <KawaiiText
              variant="caption"
              color={tab === t.key ? colors.black : colors.grayDark}>
              {t.label}
            </KawaiiText>
          </Pressable>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {tab === 'skin' && renderSkins()}
        {tab === 'costume' && renderCostumes()}
        {tab === 'color' && renderColors()}
      </ScrollView>
    </SafeAreaView>
  );
};

const summary = (skinId: string, costumeId: string | null, colorId: string | null): string => {
  const skin = PRODUCTS.skins.find(s => s.id === skinId);
  const cos = costumeId ? PRODUCTS.costumes.find(c => c.id === costumeId) : null;
  const col = colorId ? PRODUCTS.colors.find(c => c.id === colorId) : null;
  const parts = [skin?.title, cos?.title, col?.title].filter(Boolean);
  return parts.join(' \u00b7 ');
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xl,
  },
  title: {paddingVertical: spacing.xs},
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  previewInfo: {flex: 1, gap: spacing.xs},
  tabs: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    gap: spacing.xs,
  },
  tabActive: {
    backgroundColor: colors.pinkSoft,
  },
  list: {
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  section: {gap: spacing.sm},
  sectionTitle: {marginTop: spacing.sm},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  gridItem: {
    width: 92,
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    gap: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  gridItemSelected: {
    borderColor: colors.pinkDark,
    backgroundColor: colors.pinkSoft,
  },
  locked: {opacity: 0.5},
  lockBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: colors.grayDark,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  colorSwatch: {
    width: 92,
    height: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  removeBtn: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.grayLight,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    borderWidth: 2,
    borderColor: 'transparent',
  },
});
