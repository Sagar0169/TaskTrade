import homeData from '../mock/home.json';

export const fetchHomeScreen = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(homeData);
    }, 1000);
  });
};
