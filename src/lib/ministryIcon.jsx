import React from 'react';
import {
  Flame, Mic2, Camera, Cross, BookOpenCheck,
  HeartHandshake, UserCheck, Sparkles,
} from 'lucide-react';

/**
 * Returns the lucide icon element for a given ministry icon name.
 * @param {string} iconName  - the `icon` field from a ministry data object
 * @param {string} [size]    - Tailwind size class pair, default "w-5 h-5"
 */
export function getMinistryIcon(iconName, size = 'w-5 h-5') {
  const props = { className: size };
  switch (iconName) {
    case 'Flame':         return <Flame         {...props} />;
    case 'Mic2':          return <Mic2          {...props} />;
    case 'Camera':        return <Camera        {...props} />;
    case 'Cross':         return <Cross         {...props} />;
    case 'BookOpenCheck': return <BookOpenCheck {...props} />;
    case 'HeartHandshake':return <HeartHandshake{...props} />;
    case 'UserCheck':     return <UserCheck     {...props} />;
    default:              return <Sparkles      {...props} />;
  }
}
