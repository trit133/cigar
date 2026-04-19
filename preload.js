const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('cigar', {
  version: process.versions.electron,
});
