import React from 'react';
import { SunIcon } from './SunIcon';
import { CloudIcon } from './CloudIcon';
import { RainIcon } from './RainIcon';
import { SnowIcon } from './SnowIcon';
import { ThunderstormIcon } from './ThunderstormIcon';

interface WeatherConditionIconProps {
  description: string;
  className?: string;
}

export const WeatherConditionIcon: React.FC<WeatherConditionIconProps> = ({ description, className }) => {
  if (!description) {
    return <CloudIcon className={className} />;
  }

  if (description.includes('뇌우') || description.includes('우박')) {
    return <ThunderstormIcon className={className} />;
  }
  if (description.includes('눈') || description.includes('싸락눈')) {
    return <SnowIcon className={className} />;
  }
  if (description.includes('비') || description.includes('이슬비') || description.includes('소나기')) {
    return <RainIcon className={className} />;
  }
  if (description.includes('맑음')) {
    return <SunIcon className={className} />;
  }
  if (description.includes('구름') || description.includes('흐림') || description.includes('안개')) {
    return <CloudIcon className={className} />;
  }

  // Default icon for any other conditions
  return <CloudIcon className={className} />;
};
