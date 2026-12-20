import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Logo from '../../shared/components/Logo/Logo';
import Button from '../../shared/components/Button/Button';

const Style_Content = styled.View`
  flex: 1;
  flex-direction: column;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `}
`;

const Style_Row = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `};
`;

const Style_Actions = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  ${({ theme }) => css`
    gap: ${theme.spacing.xs.px};
  `}
`;

const Home = () => {
  const [transferMode, setTransferMode] = useState<'local' | 'remote'>('local');
  const { t } = useTranslation();

  return (
    <>
      <Style_Content>
        <Style_Row>
          <Logo />
        </Style_Row>
      </Style_Content>
        <Style_Actions>
          <ButtonBar
            buttons={[
              {
                icon: 'wifi',
                children: t('local'),
                type: transferMode === 'local' ? 'primary' : 'transparent',
                onPress: () => setTransferMode('local'),
              },
              {
                icon: 'globe',
                children: t('remote'),
                type: transferMode === 'remote' ? 'primary' : 'transparent',
                onPress: () => setTransferMode('remote'),
              },
            ]}
          />
          <Button icon="history" type="transparent" />
        </Style_Actions>
    </>
  );
};

export default Home;
