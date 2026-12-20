import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// 静态 HTML 不包含查询参数。首次水合沿用无参数的内容，站内跳转和原生端直接使用当前参数。
export function useQueryReady() {
  return useSyncExternalStore(subscribe, client, server);
}
