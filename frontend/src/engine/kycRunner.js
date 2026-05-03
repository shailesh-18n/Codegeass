import kycTree from '../data/kyc-tree.json';

let currentPath = ['root'];

export const getNode = (nodeId) => {
  return kycTree[nodeId] || null;
};

export const getCurrentPath = () => {
  return [...currentPath];
};

export const appendToPath = (nodeId) => {
  currentPath.push(nodeId);
};

export const resetPath = () => {
  currentPath = ['root'];
};

export const goBack = () => {
  if (currentPath.length > 1) {
    currentPath.pop();
  }
  return currentPath[currentPath.length - 1];
};
