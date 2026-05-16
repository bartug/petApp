export const initAds = async () => {
  return;
};

export const showRewardedAd = async (): Promise<boolean> => {
  await new Promise(r => setTimeout(r, 600));
  return true;
};
