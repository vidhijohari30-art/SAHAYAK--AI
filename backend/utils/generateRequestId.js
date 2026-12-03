import crypto from 'node:crypto';

export function generateRequestId() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SAH-${year}-${suffix}`;
}

export function generateTrackingToken() {
  return crypto.randomBytes(20).toString('hex');
}
