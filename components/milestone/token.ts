import type { GlobalToken } from '../theme/internal';

export interface MilestoneToken extends GlobalToken {
  // 里程碑组件的自定义 token
}

export const prepareToken = (token: GlobalToken) => {
  return {
    ...token,
  };
};