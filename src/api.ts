import type { ITunesResult } from "./types";

const apiURL = "https://itunes.apple.com/search";

const delay = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const searchMusic = async (
  term: string,
  signal?: AbortSignal
): Promise<ITunesResult> => {
  await delay(1000);
  const response = await fetch(`${apiURL}?term=${term}&entity=song&limit=20`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Music data fetch error.");
  }
  const data = await response.json();
  return data as ITunesResult;
};
