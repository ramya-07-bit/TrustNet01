// Calls the real backend Admin module (src/routes/admin.routes.js).
// Exposes the existing real backend capabilities for platform verification review and startup moderation.
import { apiClient } from './apiClient';

export async function getAdminMe() {
  return apiClient.get('/admin/me');
}

export async function listVerifications(options = {}) {
  return apiClient.get('/admin/verifications', options);
}

export async function getVerification(userId) {
  return apiClient.get(`/admin/verifications/${userId}`);
}

export async function approveVerification(userId) {
  return apiClient.post(`/admin/verifications/${userId}/approve`);
}

export async function rejectVerification(userId, reason) {
  return apiClient.post(`/admin/verifications/${userId}/reject`, reason ? { reason } : undefined);
}

export async function listAdminStartups(options = {}) {
  return apiClient.get('/admin/startups', options);
}

export async function suspendStartup(startupId, reason) {
  return apiClient.post(
    `/admin/startups/${startupId}/suspend`,
    reason ? { reason } : undefined
  );
}

export async function restoreStartup(startupId) {
  return apiClient.post(`/admin/startups/${startupId}/restore`);
}
