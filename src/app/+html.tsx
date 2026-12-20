import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <ScrollViewStyleReset />
        <style>{`
          /* 正式站的固定徽标占底部 64px。弹窗由 Web 单独挂载在根节点之外。 */
          body:has(iframe#nl-badge-frame) {
            --badge-space: 64px;
            background: #080D12;
          }
          body:has(iframe#nl-badge-frame) #root { height: calc(100% - var(--badge-space)); }
          body:has(iframe#nl-badge-frame) [aria-modal="true"] { bottom: var(--badge-space); }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
