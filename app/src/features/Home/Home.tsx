import React, { ComponentProps, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Logo from '../../shared/components/Logo/Logo';
import Button from '../../shared/components/Button/Button';
import { openPicker } from '@share/file-picker';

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
  const [mode, setMode] = useState<ComponentProps<typeof Logo>['state']>('idle');
  const { t } = useTranslation();

  
  const initiateFileSelection = async () => {
    if (mode === 'indefinite') return;
    setMode('awaiting');

    const files = await openPicker();
    if(files.length > 0) {
      console.log(files);
      setMode('indefinite');
    } else {
      setMode('idle');
    }

    // const path = fs.CachesDirectoryPath + '/shared_files';

    // fs.mkdir(path);

    // console.log(path)

    // const server = new StaticServer({ port: 8080, fileDir: path });
    // server.start().then(url => {
    //   console.log(`Server started at ${url}`);
    // });
  };

  return (
    <>
      <Style_Content>
        <Style_Row>
          <Logo onPress={initiateFileSelection} state={mode} />
        </Style_Row>
      </Style_Content>
      <Style_Actions>
        <ButtonBar
          isDisabled={mode === 'indefinite'}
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
        <Button
          icon="history"
          type="transparent"
        />
      </Style_Actions>
    </>
  );
};

export default Home;
