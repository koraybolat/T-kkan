const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function(env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  config.resolve = config.resolve || {};
  config.resolve.alias = {
    ...(config.resolve.alias || {}),
    // map react-native-vector-icons imports to @expo/vector-icons for web
    '@react-native-vector-icons/material-design-icons': '@expo/vector-icons/MaterialCommunityIcons',
    'react-native-vector-icons': '@expo/vector-icons',
    'react-native-vector-icons/MaterialIcons': '@expo/vector-icons/MaterialIcons',
    'react-native-vector-icons/MaterialCommunityIcons': '@expo/vector-icons/MaterialCommunityIcons',
    'react-native-vector-icons/Ionicons': '@expo/vector-icons/Ionicons',
    'react-native-vector-icons/Entypo': '@expo/vector-icons/Entypo',
    'react-native-vector-icons/FontAwesome': '@expo/vector-icons/FontAwesome',
    'react-native-vector-icons/Feather': '@expo/vector-icons/Feather',
    'react-native-vector-icons/AntDesign': '@expo/vector-icons/AntDesign'
  };

  return config;
};
