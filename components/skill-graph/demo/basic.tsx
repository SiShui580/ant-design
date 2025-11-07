import React from 'react';
import SkillGraph from 'antd/es/skill-graph';

const data = {
  nodes: [
    { id: '1', name: 'HTML', level: 1, category: '前端基础' },
    { id: '2', name: 'CSS', level: 1, category: '前端基础' },
    { id: '3', name: 'JavaScript', level: 1, category: '前端基础' },
    { id: '4', name: 'React', level: 2, category: '前端框架' },
    { id: '5', name: 'Vue', level: 2, category: '前端框架' },
    { id: '6', name: 'Node.js', level: 2, category: '后端' },
    { id: '7', name: 'Ant Design', level: 3, category: 'UI组件库' },
  ],
  edges: [
    { source: '1', target: '4', relationship: '基础' },
    { source: '2', target: '4', relationship: '基础' },
    { source: '3', target: '4', relationship: '基础' },
    { source: '1', target: '5', relationship: '基础' },
    { source: '2', target: '5', relationship: '基础' },
    { source: '3', target: '5', relationship: '基础' },
    { source: '3', target: '6', relationship: '基础' },
    { source: '4', target: '7', relationship: '依赖' },
    { source: '5', target: '7', relationship: '依赖' },
  ],
};

const App: React.FC = () => {
  return <SkillGraph data={data} width={800} height={600} />;
};

export default App;