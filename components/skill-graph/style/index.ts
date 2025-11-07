import type { CSSObject } from '@ant-design/cssinjs';
import { genStyleHooks } from '../../theme/internal';

export interface ComponentToken {
  // 技能图谱组件的自定义 token
}

export const prepareComponentToken = (token: any): ComponentToken => {
  return {
    ...token,
  };
};

export default genStyleHooks(
  'SkillGraph',
  (token) => {
    const skillGraphToken = token as any;

    const root: CSSObject = {
      '.ant-skill-graph': {
        // 技能图谱组件的样式
      },
    };

    return root;
  },
  prepareComponentToken,
);