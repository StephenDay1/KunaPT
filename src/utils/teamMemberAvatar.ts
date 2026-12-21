import type { CSSProperties } from 'react';
import type { TeamMember, TeamMemberImageFocus } from '../data/team';

const DEFAULT_IMAGE_FOCUS: TeamMemberImageFocus = { centerX: 50, centerY: 50, zoomWidth: 100 };

/** Styles for a square avatar crop centered on `imageFocus`, with uniform scaling only. */
export function teamMemberAvatarImageStyle(member: TeamMember): CSSProperties {
  const { centerX, centerY, zoomWidth } = member.imageFocus ?? DEFAULT_IMAGE_FOCUS;
  const scale = zoomWidth / 100;

  return {
    objectFit: 'cover',
    objectPosition: `${centerX}% ${centerY}%`,
    transform: `scale(${scale})`,
    transformOrigin: `${centerX}% ${centerY}%`,
  };
}

/** Up to two initials from a display name, ignoring credentials after a comma. */
export function teamMemberInitials(name: string) {
  const words = name.split(',')[0].trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return letters.map((w) => w[0]).join('').toUpperCase();
}
