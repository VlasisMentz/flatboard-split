import type { ParameterProfile } from '../src/interfaces.js';

export const profile: ParameterProfile = {
  output: {
    showSwitches: true,
    showKeycaps: true,
    keycapProfile: 'choc',
  },
  layout: {
    mode: 'split',
    matrix: {
      rowLayout: [
        { start: 0, length: 6, offset: 0 },
        { start: 0, length: 6, offset: 0 },
        { start: 0, length: 6, offset: 0 },
        { start: 0, length: 6, offset: 0 },
      ],
    },
    edgeMargin: {
      top: 1.5,
      bottom: 1.5,
      left: 3.5,
      right: 3.5,
    },
    baseDegrees: 0.0,
  },
  switch: {
    type: 'choc',
  },
  enclosure: {
    cornerRadius: 2,
    plate: {
      topThickness: 1.5,
      bottomThickness: 1.5,
    },
    walls: {
      thickness: 1.5,
      height: 11.0,
    },
    bottomPadsSockets: [],
  },
  connectors: [
    {
      type: 'usbC',
      enabled: true,
      face: 'top',
      position: 0.5,
      clearance: 0.1,
      zOffset: -3,
    },
    {
      type: 'slideSwitch',
      enabled: true,
      face: 'top',
      position: 0.28,
      clearance: 0.1,
      zOffset: -3,
    },
    {
      type: 'resetSwitch',
      enabled: true,
      face: 'top',
      position: 0.39,
      clearance: 0.1,
      zOffset: -3,
    },
  ],
};
