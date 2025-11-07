import type { CSSObject } from '@ant-design/cssinjs';
import { genStyleHooks } from '../../theme/internal';

export interface ComponentToken {
  // 里程碑组件的自定义 token
}

export const prepareComponentToken = (token: any): ComponentToken => {
  return {
    ...token,
  };
};

export default genStyleHooks(
  'Milestone',
  (token) => {
    const milestoneToken = token as any;

    const root: CSSObject = {
      '.ant-milestone': {
        // 里程碑组件的样式
      },
    };

    return root;
  },
  prepareComponentToken,
);