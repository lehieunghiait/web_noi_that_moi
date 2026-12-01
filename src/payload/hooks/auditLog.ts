import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

// Ghi nhật ký thao tác (ai, lúc nào, sửa gì) vào collection "audit-logs".
const IGNORE = new Set(['updatedAt', 'createdAt', 'updatedBy', '_status', 'id']);

function diff(prev: Record<string, unknown> | undefined, next: Record<string, unknown>) {
  if (!prev) return undefined;
  const changes: Record<string, { from: unknown; to: unknown }> = {};
  for (const key of Object.keys(next)) {
    if (IGNORE.has(key)) continue;
    const a = JSON.stringify(prev[key] ?? null);
    const b = JSON.stringify(next[key] ?? null);
    if (a !== b) changes[key] = { from: prev[key] ?? null, to: next[key] ?? null };
  }
  return Object.keys(changes).length ? changes : undefined;
}

export const auditAfterChange: CollectionAfterChangeHook = async ({ collection, doc, previousDoc, operation, req }) => {
  if (collection.slug === 'audit-logs' || req.context?.skipAudit) return doc;
  await req.payload.create({
    collection: 'audit-logs',
    overrideAccess: true,
    req,
    data: {
      action: operation === 'create' ? 'create' : 'update',
      entity: collection.slug,
      docId: String(doc.id),
      user: req.user?.collection === 'users' ? req.user.id : undefined,
      changes: operation === 'update' ? diff(previousDoc, doc) : undefined,
    },
  });
  return doc;
};

export const auditAfterDelete: CollectionAfterDeleteHook = async ({ collection, doc, req }) => {
  if (collection.slug === 'audit-logs' || req.context?.skipAudit) return doc;
  await req.payload.create({
    collection: 'audit-logs',
    overrideAccess: true,
    req,
    data: {
      action: 'delete',
      entity: collection.slug,
      docId: String(doc.id),
      user: req.user?.collection === 'users' ? req.user.id : undefined,
    },
  });
  return doc;
};

export const auditGlobalAfterChange: GlobalAfterChangeHook = async ({ global, doc, previousDoc, req }) => {
  if (req.context?.skipAudit) return doc;
  await req.payload.create({
    collection: 'audit-logs',
    overrideAccess: true,
    req,
    data: {
      action: 'update',
      entity: `global:${global.slug}`,
      docId: global.slug,
      user: req.user?.collection === 'users' ? req.user.id : undefined,
      changes: diff(previousDoc, doc),
    },
  });
  return doc;
};
