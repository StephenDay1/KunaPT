import type { TeamMember } from '../data/team';
import { teamMemberInitials } from '../utils/teamMemberAvatar';

interface TeamMemberPhotoPlaceholderProps {
  member: TeamMember;
  /** Font size for the initials; size it to the container. */
  textClassName?: string;
}

/** Shown in place of a team member photo when `imageUrl` is not set. Fills its container. */
export default function TeamMemberPhotoPlaceholder({
  member,
  textClassName = 'text-sm',
}: TeamMemberPhotoPlaceholderProps) {
  return (
    <span
      aria-hidden
      className={`flex h-full w-full select-none items-center justify-center bg-brand-100 font-serif font-bold text-brand-600 ${textClassName}`}
    >
      {teamMemberInitials(member.name)}
    </span>
  );
}
