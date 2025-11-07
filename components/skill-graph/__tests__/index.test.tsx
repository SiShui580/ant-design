import React from 'react';
import { render } from '@testing-library/react';
import SkillGraph from '../index';

describe('SkillGraph Component', () => {
  const data = {
    nodes: [
      { id: '1', name: 'HTML', level: 1, category: '前端基础' },
      { id: '2', name: 'CSS', level: 1, category: '前端基础' },
      { id: '3', name: 'JavaScript', level: 1, category: '前端基础' },
    ],
    edges: [
      { source: '1', target: '2', relationship: '关联' },
      { source: '2', target: '3', relationship: '关联' },
    ],
  };

  it('should render correctly', () => {
    const { container } = render(<SkillGraph data={data} />);
    expect(container).toMatchSnapshot();
  });

  it('should support custom width and height', () => {
    const { container } = render(<SkillGraph data={data} width={1000} height={800} />);
    expect(container.firstChild?.firstChild).toHaveStyle('width: 100%');
    expect(container.firstChild?.firstChild).toHaveStyle('height: 100%');
  });
});