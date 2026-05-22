import * as React from 'react';
// import styles from './TestSpFx.module.scss';
import type { ITestSpFxProps } from './ITestSpFxProps';
import EmployeeFrom from './EmployeeForm';
// import { escape } from '@microsoft/sp-lodash-subset';

export default class TestSpFx extends React.Component<ITestSpFxProps> {
  public render(): React.ReactElement<ITestSpFxProps> {
    // const {
    //   description,
    //   isDarkTheme,
    //   environmentMessage,
    //   hasTeamsContext,
    //   userDisplayName
    // } = this.props;

    return (
      <EmployeeFrom></EmployeeFrom> 
    

    );
  }
}
