// Jembatan ke fitur Android: menu bagikan, berkas cadangan, dan tombol back.
// Dibundel oleh esbuild menjadi www/native.js (lihat package.json, perintah "build").
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { App } from '@capacitor/app';

window.HPPNative = {
  native: Capacitor.isNativePlatform(),
  async shareText(text) {
    await Share.share({ text, dialogTitle: 'Kirim catatan' });
  },
  async shareFile(name, data) {
    const r = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ title: 'Cadangan HPP', files: [r.uri], dialogTitle: 'Simpan cadangan' });
  },
  onBack(fn) { App.addListener('backButton', fn); },
  minimize() { return App.minimizeApp(); }
};
