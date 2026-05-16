import React, { useState } from 'react';
import Text from '../../shared/components/Text/Text';
import { useTranslation } from 'react-i18next';
import Heading from '../../shared/components/Heading/Heading';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import { View } from 'react-native';

const Tasks = () => {
  const { t } = useTranslation();
  const [workspace, setWorkspace] = useState<'shared' | 'personal'>('shared');

  return (
    <>
      <Heading>
        <Text fontSize="xxl" fontWeight="bold">
          {t('tasks')}
        </Text>
        <ButtonBar
          buttons={[
            {
              icon: 'globe',
              children: t('shared'),
              type: workspace === 'shared' ? 'primary' : 'transparent',
              onPress: () => setWorkspace('shared'),
            },
            {
              icon: ['far', 'user'],
              children: t('personal'),
              type: workspace === 'personal' ? 'primary' : 'transparent',
              onPress: () => setWorkspace('personal'),
            },
          ]}
        />
      </Heading>
    </>
  );
};

export default Tasks;
