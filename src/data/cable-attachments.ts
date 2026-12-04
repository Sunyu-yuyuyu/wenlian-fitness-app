const attachments = {
  straight: { name: '直杆', guide: '双手握在对称位置。短直杆可做下压或弯举，长下拉杆用于头顶下拉。' },
  parallel: { name: 'V 型对握把', guide: '双掌相对握住两侧，适用于允许换把的划船或下拉机。' },
  rope: { name: '绳索把手', guide: '检查绳端挡头和绳体，握住两端，可用于下压或面拉。' },
  single: { name: '单手把手', guide: '手掌穿过把环握住手柄，用于单侧侧平举等动作。' },
  ankle: { name: '脚踝绑带', guide: '绕在脚踝上方扣牢，用低位滑轮做后踢；先轻拉检查扣点。' },
};
type AttachmentId = keyof typeof attachments;
const stationAttachments: Record<string, AttachmentId[]> = {
  'cable-column': ['straight', 'parallel', 'rope', 'single', 'ankle'],
  'cable-station': ['straight', 'parallel', 'rope', 'single', 'ankle'],
  'cable-row-station': ['parallel', 'straight', 'single'],
  'lat-pulldown-machine': ['straight', 'parallel'],
};
export function compatibleAttachments(id: string) {
  return (stationAttachments[id] ?? []).map(key => attachments[key]);
}
