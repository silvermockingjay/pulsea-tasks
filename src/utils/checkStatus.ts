import type { Client } from './data';

export function checkStatus(client: Client) {
  if (!client.membership) return 'Нет абонемента';
  const endDate = new Date(client.membership.endDate);
  const visits = client.membership.visitsLeft;
  const isExpired = Date.now() > endDate.getTime();
  const visitsLeft = visits === null || visits > 0;
  if (isExpired) return 'Истек';
  if (!visitsLeft) return 'Занятия закончились';
  if (!isExpired && visitsLeft) return 'Активен';
}
