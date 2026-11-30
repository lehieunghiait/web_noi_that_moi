import type { TypedUser } from 'payload';
import React from 'react';
import { initials } from './initials';

// Avatar chữ cái (admin.avatar) – thay Gravatar để không phụ thuộc dịch vụ ngoài.
export function Avatar({ user }: { user?: TypedUser | null }) {
  const u = (user ?? {}) as { name?: string; email?: string };
  return <span className="lf-avatar">{initials(u.name, u.email)}</span>;
}

export default Avatar;
