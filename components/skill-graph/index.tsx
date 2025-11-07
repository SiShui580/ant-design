import React from 'react';
import { Card } from 'antd';
import G6 from '@antv/g6';

interface SkillNode {
  id: string;
  name: string;
  level: number;
  category: string;
}

interface SkillEdge {
  source: string;
  target: string;
  relationship: string;
}

interface SkillGraphProps {
  data: {
    nodes: SkillNode[];
    edges: SkillEdge[];
  };
  width?: number;
  height?: number;
}

const SkillGraph: React.FC<SkillGraphProps> = ({ data, width = 800, height = 600 }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const graphRef = React.useRef<G6.Graph | null>(null);

  React.useEffect(() => {
    if (!containerRef.current) return;

    // 初始化G6图表
    const graph = new G6.Graph({
      container: containerRef.current,
      width,
      height,
      modes: {
        default: ['drag-canvas', 'zoom-canvas', 'drag-node'],
      },
      defaultNode: {
        type: 'circle',
        size: 40,
        style: {
          fill: '#165DFF',
          stroke: '#fff',
          lineWidth: 2,
        },
        labelCfg: {
          style: {
            fill: '#fff',
            fontSize: 12,
            fontWeight: 500,
          },
        },
      },
      defaultEdge: {
        type: 'polyline',
        style: {
          radius: 10,
          offset: 15,
          endArrow: {
            path: G6.Arrow.triangle(8, 10, 0),
            fill: '#aaa',
          },
          stroke: '#aaa',
          lineWidth: 2,
        },
      },
      layout: {
        type: 'dagre',
        rankdir: 'LR',
        nodesep: 50,
        ranksep: 100,
      },
    });

    // 渲染数据
    graph.data(data);
    graph.render();

    graphRef.current = graph;

    // 清理函数
    return () => {
      graph.destroy();
    };
  }, [data, width, height]);

  return (
    <Card title="技能图谱">
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </Card>
  );
};

export default SkillGraph;