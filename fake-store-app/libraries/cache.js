const cache = {};

export const getCache = (key) => {
  if (!cache[key]) return null;

  const { data, expiry } = cache[key];
  if (expiry && expiry < Date.now()) {
    delete cache[key];
    return null;
  }
  return data;
};

export const setCache = (key, data, ttl = 60_000) => {
  cache[key] = {
    data,
    expiry: Date.now() + ttl,
  };
};
