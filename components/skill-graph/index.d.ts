import * as React from 'react';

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

declare const SkillGraph: React.FC<SkillGraphProps>;

export default SkillGraph;