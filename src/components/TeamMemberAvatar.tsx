import type { TeamMember } from '../data/team';
import { teamMemberAvatarImageStyle } from '../utils/teamMemberAvatar';
import TeamMemberPhotoPlaceholder from './TeamMemberPhotoPlaceholder';

interface TeamMemberAvatarProps {
  member: TeamMember;
  className?: string;
  /** Font size for the initials placeholder when the member has no photo. */
  placeholderTextClassName?: string;
}

export default function TeamMemberAvatar({
  member,
  className = 'w-11 h-11 rounded-full',
  placeholderTextClassName,
}: TeamMemberAvatarProps) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden bg-slate-100 ${className}`}>
      {member.imageUrl ? (
        <img
          src={member.imageUrl}
          alt=""
          aria-hidden
          className="h-full w-full"
          style={teamMemberAvatarImageStyle(member)}
        />
      ) : (
        <TeamMemberPhotoPlaceholder member={member} textClassName={placeholderTextClassName} />
      )}
    </span>
  );
}
