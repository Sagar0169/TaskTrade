let cachedHomeData: any = null;

export const saveHomeCache = (data: any) => {
  cachedHomeData = data;
};

export const getHomeCache = () => {
  return cachedHomeData;
};
