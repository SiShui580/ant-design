import React from 'react';
import { render } from '@testing-library/react';
import Milestone from '../index';

describe('Milestone Component', () => {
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
  ];

  it('should render correctly', () => {
    const { container } = render(<Milestone milestones={milestones} />);
    expect(container).toMatchSnapshot();
  });

  it('should support current prop', () => {
    const { container } = render(<Milestone milestones={milestones} current={1} />);
    const steps = container.querySelectorAll('.ant-steps-item');
    expect(steps[1]).toHaveClass('ant-steps-item-process');
  });
});