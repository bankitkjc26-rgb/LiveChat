interface IFileMetadata {
  width?: number;
  height?: number;
  duration?: number;
  blurhash?: string;
  thumbnail?: string;
}

export interface IFile {
  _id: string;
  metadata: IFileMetadata | null;
  filename: string;
  originalname: string;
  mimetype: string;
  size: number;
  sizeDisplay: string;
  url: string;
  storage: string;
}
