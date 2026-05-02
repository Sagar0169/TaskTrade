export const isFeatureEnabled = (
  flags: Record<string, boolean>,
  key: string,
) => {
  return !!flags?.[key];
};
