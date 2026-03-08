// Copyright (c) 2019 the Octant contributors. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0
//
import { Injectable } from '@angular/core';
import '@cds/core/icon/register.js';
import { ClarityIcons } from '@cds/core/icon';

export interface IconAble {
  iconName?: string;
  iconSource?: string;
}

@Injectable({
  providedIn: 'root',
})
export class IconService {
  constructor() {}

  load(item: IconAble): string {
    if (!item.iconName || item.iconName === '') {
      return '';
    }

    if (!ClarityIcons.registry[item.iconName]) {
      ClarityIcons.addIcons([item.iconName, item.iconSource]);
    }

    return item.iconName;
  }
}
