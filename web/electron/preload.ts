/*
 *  Copyright (c) 2020 the Octant contributors. All Rights Reserved.
 *  SPDX-License-Identifier: Apache-2.0
 */

import { contextBridge, ipcRenderer } from 'electron';
import ElectronStore = require('electron-store');

const store = new ElectronStore();

contextBridge.exposeInMainWorld('octantElectron', {
  onPortMessage: (callback: (port: number) => void) => {
    ipcRenderer.once('port-message', (_event: any, port: number) => callback(port));
  },
  onOpenPreferences: (callback: () => void) => {
    ipcRenderer.on('openPreferences', () => callback());
  },
  sendPreferencesChanged: () => {
    ipcRenderer.send('preferences', 'changed');
  },
  storeGet: (key: string, defaultValue?: any) => store.get(key, defaultValue),
  storeSet: (key: string, value: any) => store.set(key, value),
  platform: process.platform,
  isElectron: true,
});
