import React from 'react';
export default function ProgressBar({value,label='Progress'}){
 const progress=Math.min(100,Math.max(0,Number(value)||0));
 return <div className="sow-ex-progress"><div><span>{label}</span><strong>{progress}%</strong></div><progress value={progress} max="100" aria-label={label}>{progress}%</progress></div>;
}
