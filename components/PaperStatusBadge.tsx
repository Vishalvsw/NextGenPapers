
import React from 'react';
import { PaperStatus } from '../types';

interface PaperStatusBadgeProps {
  status: PaperStatus;
}

const statusStyles: Record<PaperStatus, string> = {
  [PaperStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [PaperStatus.UNDER_REVIEW]: 'bg-blue-100 text-blue-800',
  [PaperStatus.REVISION_REQUESTED]: 'bg-orange-100 text-orange-800',
  [PaperStatus.ACCEPTED]: 'bg-green-100 text-green-800',
  [PaperStatus.REJECTED]: 'bg-red-100 text-red-800',
  [PaperStatus.PUBLISHED]: 'bg-purple-100 text-purple-800',
};

const PaperStatusBadge: React.FC<PaperStatusBadgeProps> = ({ status }) => {
  return (
    <span
      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
};

export default PaperStatusBadge;
