import type { DefaultServerCellComponentProps, Payload } from 'payload';
import React, { cache } from 'react';

// Ô "Người cập nhật": hiện tên người dùng. Tra cứu phía server (bỏ qua quyền đọc Users)
// để tài khoản Sale cũng thấy tên, thay vì chỉ thấy ID của người khác.
const userName = cache(async (payload: Payload, id: number | string) => {
  try {
    const user = await payload.findByID({ collection: 'users', id, depth: 0, overrideAccess: true });
    return (user as { name?: string | null; email?: string }).name || user.email;
  } catch {
    return undefined;
  }
});

export async function UserNameCell({ cellData, payload }: DefaultServerCellComponentProps) {
  const id = cellData && typeof cellData === 'object' ? (cellData as { id?: number | string }).id : cellData;
  if (id === null || id === undefined || id === '') return null;
  const name = await userName(payload, id as number | string);
  return <span>{name ?? `#${id}`}</span>;
}

export default UserNameCell;
