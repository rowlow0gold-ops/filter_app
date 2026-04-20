import { requireNativeModule, requireNativeViewManager } from 'expo-modules-core';
import * as React from 'react';
import { ViewProps } from 'react-native';

export type BugMode =
  | 'normal'
  | 'bee'
  | 'fly'
  | 'mosquito'
  | 'cockroach'
  | 'spider'
  | 'butterfly'
  | 'scorpion'
  | 'grasshopper'
  | 'ant';

export interface BugCameraViewProps extends ViewProps {
  mode: BugMode;
}

const NativeView: React.ComponentType<BugCameraViewProps> =
  requireNativeViewManager('BugCameraModule');

export function BugCameraView(props: BugCameraViewProps) {
  return React.createElement(NativeView, props);
}

interface BugCameraModuleType {
  captureAsync(): Promise<string>;
}

export const BugCameraModule =
  requireNativeModule<BugCameraModuleType>('BugCameraModule');

export async function captureAsync(): Promise<string> {
  return BugCameraModule.captureAsync();
}
