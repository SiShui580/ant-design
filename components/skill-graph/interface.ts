// 技能图谱组件的接口定义
export interface SkillNode {
  id: string;
  name: string;
  level: number;
  category: string;
}

export interface SkillEdge {
  source: string;
  target: string;
  relationship: string;
}

export interface SkillGraphProps {
  data: {
    nodes: SkillNode[];
    edges: SkillEdge[];
  };
  width?: number;
  height?: number;
}

export interface Locale {
  [key: string]: {
    title: string;
  };
}