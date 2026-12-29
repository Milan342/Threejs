import React from 'react';
import { Composition } from 'remotion';
import { IslandFlythrough } from './IslandFlythrough';

export const RemotionRoot = () => (
  <Composition
    id="IslandFlythrough"
    component={IslandFlythrough}
    durationInFrames={240}
    fps={30}
    width={1920}
    height={1080}
  />
);
