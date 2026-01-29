import { type PressableProps } from 'react-native';

export type ButtonProps = PressableProps & {
  children: React.ReactNode;
  scaleOnPress?: number;
  disabled?: boolean;
};
