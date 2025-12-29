export interface ITunesTrack {
  trackId: number;
  artistName: string;
  trackName: string;
  collectionName: string;
  previewUrl: string;
  artworkUrl100: string;
  kind: string;
}

export interface ITunesResult {
  resultCount: number;
  results: ITunesTrack[];
}
