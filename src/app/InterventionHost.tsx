import React from 'react';
import {PetIntervention} from '../components/feedback/PetIntervention';
import {useAppLifecycle} from './AppLifecycle';

export const InterventionHost: React.FC = () => {
  const {interventionVisible, interventionStat, dismissIntervention} =
    useAppLifecycle();
  return (
    <PetIntervention
      visible={interventionVisible}
      topNeed={interventionStat}
      onDismiss={dismissIntervention}
    />
  );
};
