export const getArtworkByPage = async (page: Number) => {
  const requestURL: string = `${import.meta.env.VITE_BASE_URL_V1}/artworks?page=${page}`;
  const response = await fetch(requestURL);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data;
};


