module.exports = {
  packagerConfig: {
    asar: true,
    icon: './public/icon', // Add your app icon here
    executableName: 'ml-data-studio'
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'MLDataStudio'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin', 'linux']
    },
    {
      name: '@electron-forge/maker-deb',
      config: {}
    }
  ],
  publishers: [],
  plugins: []
};
