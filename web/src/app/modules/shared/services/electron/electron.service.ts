/*
 * Copyright (c) 2020 the Octant contributors. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { PreferencesService } from '../preferences/preferences.service';

declare global {
  interface Window {
    octantElectron?: {
      onPortMessage: (callback: (port: number) => void) => void;
      onOpenPreferences: (callback: () => void) => void;
      sendPreferencesChanged: () => void;
      storeGet: (key: string, defaultValue?: any) => any;
      storeSet: (key: string, value: any) => void;
      platform: string;
      isElectron: boolean;
    };
  }
}

@Injectable({
  providedIn: 'root',
})
export class ElectronService {
  public portNumber: number;

  constructor(private preferencesService: PreferencesService) {
    if (this.isElectron()) {
      window.octantElectron.onPortMessage((port: number) => {
        this.portNumber = port;
      });

      window.octantElectron.onOpenPreferences(() => {
        if (!this.preferencesService.preferencesOpened.value) {
          this.preferencesService.preferencesOpened.next(true);
        }
      });
    }
  }

  isElectron(): boolean {
    return this.preferencesService.isElectron();
  }

  port(): number {
    return this.portNumber;
  }

  platform(): string {
    if (!this.isElectron()) {
      return '';
    }
    const p = window.octantElectron.platform;
    switch (p) {
      case 'linux':
      case 'darwin':
      case 'win32':
        return p;
      default:
        return 'unknown';
    }
  }
}
