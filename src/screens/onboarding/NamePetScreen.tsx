import React, {useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {colors, radius, spacing, typography} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Button} from '../../components/common/Button';
import {OnboardingStackParamList} from '../../navigation/types';
import {usePetStore} from '../../store/petStore';
import {useUserStore} from '../../store/userStore';
import {Species} from '../../types/pet';
import {debouncedSyncPet, debouncedSyncUser} from '../../services/sync';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'NamePet'>;

export const NamePetScreen: React.FC<Props> = ({route}) => {
  const {skinId, species} = route.params;
  const [name, setName] = useState('');
  const trimmed = name.trim();
  const valid = trimmed.length >= 2 && trimmed.length <= 20;

  const onCreate = () => {
    const user = useUserStore.getState().user;
    if (!user || !valid) {
      return;
    }
    usePetStore.getState().hatchPet({
      ownerUid: user.uid,
      species: species as Species,
      name: trimmed,
      skinId,
    });
    const pet = usePetStore.getState().pet;
    if (pet) {
      useUserStore.getState().setCurrentPetId(pet.id);
      debouncedSyncPet(pet, 0);
      debouncedSyncUser({...user, currentPetId: pet.id}, 0);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <KawaiiText variant="h1" color={colors.black} align="center">
          Ona ne ad verelim?
        </KawaiiText>
        <KawaiiText
          variant="body"
          color={colors.grayDark}
          align="center"
          style={styles.sub}>
          Sevimli ve k\u0131sa bir isim se\u00e7ebilirsin.
        </KawaiiText>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="\u00d6r. Mochi"
          placeholderTextColor={colors.gray}
          maxLength={20}
          autoFocus
          style={styles.input}
        />
      </View>

      <Button label="Hadi ba\u015flayal\u0131m" onPress={onCreate} disabled={!valid} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
  },
  body: {
    marginTop: spacing.xxxl,
    gap: spacing.lg,
  },
  sub: {
    paddingHorizontal: spacing.xl,
  },
  input: {
    ...typography.h2,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    color: colors.black,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
