import React from 'react';

interface FileSizeProps {
  bytes?: number | null;
}

const FileSize: React.FC<FileSizeProps> = ({ bytes }) => {
  if (!bytes) return <span>0 Bytes</span>;

  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  const displayValue = Number.isInteger(value) ? value : value.toFixed(2);

  return <span>{`${displayValue} ${units[i]}`}</span>;
};

export default FileSize;
