export const startGoldPriceUpdates = (
  callback: (data: any) => void,
): (() => void) => {
  let lastPrice = 9245;

  const id = setInterval(() => {
    const delta = Math.floor(Math.random() * 160) - 80; // -80 to +80
    lastPrice = Math.max(8800, lastPrice + delta);
    const sign = delta >= 0 ? '+' : '';

    callback({
      price: `₹${lastPrice.toLocaleString('en-IN')} / gram`,
      change: `${sign}₹${delta}`,
      updated_at: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }, 5000);

  return () => clearInterval(id); // caller must invoke this on unmount
};
