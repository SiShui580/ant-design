import * as React from 'react';

export interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  progress: number;
  date?: string;
}

export interface MilestoneProps {
  milestones: Milestone[];
  current?: number;
}

declare const Milestone: React.FC<MilestoneProps>;

export default Milestone;