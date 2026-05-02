export const trackEvent = (eventName: string, payload?: any) => {
  console.log('Analytics Event:', {
    eventName,
    payload,
  });
};
