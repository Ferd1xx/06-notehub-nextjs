"use client";

interface EnvDebugProps {
  showInProduction?: boolean;
}

export default function EnvDebug({ showInProduction = false }: EnvDebugProps) {
  // Only show in development or if explicitly enabled in production
  if (process.env.NODE_ENV === 'production' && !showInProduction) {
    return null;
  }

  const tokenExists = !!process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
  const tokenLength = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN?.length || 0;
  const tokenPreview = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN 
    ? `${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN.substring(0, 8)}...` 
    : 'Not set';

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: '#f0f0f0', 
      padding: '10px', 
      border: '1px solid #ccc',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      fontFamily: 'monospace'
    }}>
      <h4>Environment Debug</h4>
      <p><strong>Token exists:</strong> {tokenExists ? 'Yes' : 'No'}</p>
      <p><strong>Token length:</strong> {tokenLength}</p>
      <p><strong>Token preview:</strong> {tokenPreview}</p>
      <p><strong>Environment:</strong> {process.env.NODE_ENV}</p>
    </div>
  );
}
