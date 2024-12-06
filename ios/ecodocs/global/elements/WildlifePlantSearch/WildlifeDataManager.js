import * as FileSystem from 'expo-file-system';
import { Asset } from 'expo-asset';
import Fuse from 'fuse.js';

let wildlifeData = null;
let fuseInstance = null;

const loadWildlifeData = async () => {
  if (wildlifeData) return wildlifeData;

  try {
    // Load the asset
    const asset = Asset.fromModule(require('../../../assets/data/wildlife_species.csv'));
    await asset.downloadAsync();

    // Read the file content
    const fileContent = await FileSystem.readAsStringAsync(asset.localUri);
    wildlifeData = fileContent.split('\n').filter(line => line.trim());

    // Initialize Fuse with optimized options for large datasets
    fuseInstance = new Fuse(wildlifeData, {
      threshold: 0.3,
      distance: 100,
      minMatchCharLength: 2,
      shouldSort: true,
    });

    return wildlifeData;
  } catch (error) {
    console.error('Error loading wildlife data:', error);
    return [];
  }
};

const searchWildlife = (query) => {
  if (!query) return wildlifeData || [];
  if (!fuseInstance) return [];

  return fuseInstance.search(query).map(result => result.item);
};

export { loadWildlifeData, searchWildlife };
