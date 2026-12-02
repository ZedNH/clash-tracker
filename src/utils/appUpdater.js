import { Capacitor, registerPlugin } from '@capacitor/core';

export const GITHUB_VERSION_URL = 'https://zednh.github.io/clash-tracker/version.json';
export const GITHUB_APK_URL = 'https://github.com/ZedNH/clash-tracker/releases/latest/download/ClashTracker.apk';

const InAppUpdater = registerPlugin('InAppUpdater');

export function isNativeAndroid() {
  return Capacitor.isNativePlatform();
}

export async function getLocalVersionInfo() {
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }
  return {
    version: '1.0.0',
    buildNumber: 1,
    changelog: 'Built-in APK Release',
  };
}

export async function checkGitHubForUpdate() {
  const local = await getLocalVersionInfo();
  try {
    const res = await fetch(`${GITHUB_VERSION_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) {
      return { local, remote: null, hasUpdate: false };
    }
    const remote = await res.json();
    const hasUpdate = Number(remote.buildNumber || 0) > Number(local.buildNumber || 0);
    return { local, remote, hasUpdate };
  } catch (err) {
    return { local, remote: null, hasUpdate: false, error: err.message };
  }
}

export async function applyInAppGitHubUpdate(remoteInfo) {
  if (!isNativeAndroid()) {
    window.location.reload();
    return;
  }
  const zipUrl = remoteInfo?.otaZipUrl || 'https://zednh.github.io/clash-tracker/ota-bundle.zip';
  await InAppUpdater.downloadAndApply({
    zipUrl,
    buildNumber: Number(remoteInfo?.buildNumber || 1),
  });
}

export async function resetToBundledVersion() {
  if (!isNativeAndroid()) {
    window.location.reload();
    return;
  }
  await InAppUpdater.resetToBundled();
}
