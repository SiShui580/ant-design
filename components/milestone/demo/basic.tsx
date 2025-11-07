import React from 'react';
import Milestone from 'antd/es/milestone';

const milestones = [
  {
    id: '1',
    title: '完成前端基础学习',
    description: '掌握HTML、CSS、JavaScript基础知识',
    completed: true,
    progress: 100,
    date: '2023-01-15',
  },
  {
    id: '2',
    title: '学习React框架',
    description: '掌握React的基本概念和使用方法',
    completed: true,
    progress: 100,
    date: '2023-03-20',
  },
  {
    id: '3',
    title: '学习Ant Design',
    description: '掌握Ant Design组件库的使用',
    completed: false,
    progress: 60,
  },
  {
    id: '4',
    title: '完成项目实战',
    description: '使用React和Ant Design完成一个完整的项目',
    completed: false,
    progress: 0,
  },
];

const App: React.FC = () => {
  return <Milestone milestones={milestones} current={2} />;
};

export default App;