# Milestone 学习里程碑

学习里程碑组件，用于展示学习进度和完成情况。

## 何时使用

- 当需要展示学习计划的进度时
- 当需要记录学习里程碑时
- 当需要可视化学习路径时

## 基本用法

```tsx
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
```

## API

### MilestoneProps

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| milestones | 里程碑数据 | `Milestone[]` | - |
| current | 当前进度 | `number` | 0 |

### Milestone

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| id | 里程碑唯一标识 | `string` | - |
| title | 里程碑标题 | `string` | - |
| description | 里程碑描述 | `string` | - |
| completed | 是否完成 | `boolean` | false |
| progress | 进度百分比 | `number` | 0 |
| date | 完成日期 | `string` | - |