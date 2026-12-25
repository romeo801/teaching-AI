// What a signed-in user owns, based on purchases made with their email.
import { db, ensureSchema } from './db';
import { grants, type Item } from '../../data/products';

export async function ownedItems(email: string) {
  await ensureSchema();
  const { results } = await db().prepare('SELECT product FROM purchases WHERE email = ? AND refunded_at IS NULL AND disputed_at IS NULL').bind(email).all<{ product: string }>();
  const set = new Set<Item>();
  for (const r of results) for (const i of grants(r.product)) set.add(i);
  return set;
}
export async function ownsCourse(email: string, slug: string) {
  return (await ownedItems(email)).has(`course:${slug}`);
}
