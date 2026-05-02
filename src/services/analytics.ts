export const trackEvent = (event: string, properties?: object) => {
  console.log('[Analytics]', event, properties || {});
};
