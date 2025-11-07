import type { GlobalToken } from '../theme/internal';

export interface ButtonToken extends GlobalToken {
  // 技能图谱组件的自定义 token
}

export const prepareToken = (token: GlobalToken) => {
  return {
    ...token,
  };
};