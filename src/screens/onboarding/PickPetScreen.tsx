import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Button} from '../../components/common/Button';
import {Card} from '../../components/common/Card';
import {OnboardingStackParamList} from '../../navigation/types';
import {PRODUCTS} from '../../game/constants';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'PickPet'>;

export const PickPetScreen: React.FC<Props> = ({navigation}) => {
  const skins = PRODUCTS.skins;
  const [selectedId, setSelectedId] = useState<string>(skins[0].id);
  const selected = skins.find(s => s.id === selectedId)!;

  const onContinue = () => {
    navigation.navigate('NamePet', {
      skinId: selected.id,
      species: selected.species,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <KawaiiText variant="h1" color={colors.black}>
          Hadi yeni dostunu se\u00e7
        </KawaiiText>
        <KawaiiText variant="body" color={colors.grayDark}>
          \u0130lk pet'in tamamen \u00fccretsiz.
        </KawaiiText>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {skins.map(s => {
          const locked = 'comingSoon' in s && s.comingSoon === true;
          const isFree = 'free' in s && s.free === true;
          const isSelected = s.id === selectedId;
          return (
            <Pressable
              key={s.id}
              onPress={() => !locked && setSelectedId(s.id)}
              disabled={locked}>
              <Card
                style={[
                  styles.card,
                  isSelected && styles.cardSelected,
                  locked && styles.cardLocked,
                ]}>
                <View style={styles.preview} />
                <View style={styles.cardBody}>
                  <KawaiiText variant="bodyBold" color={colors.black}>
                    {s.title}
                  </KawaiiText>
                  <KawaiiText variant="caption" color={colors.grayDark}>
                    {locked ? 'Yak\u0131nda' : isFree ? '\u00dccretsiz' : s.price}
                  </KawaiiText>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </ScrollView>

      <Button label="Devam" onPress={onContinue} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  header: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  list: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: colors.pink,
  },
  cardLocked: {
    opacity: 0.5,
  },
  preview: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.peach,
  },
  cardBody: {
    flex: 1,
    gap: spacing.xs,
  },
});
