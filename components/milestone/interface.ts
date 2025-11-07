// 里程碑组件的接口定义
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

export interface Locale {
  [key: string]: {
    title: string;
  };
}