
import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const alt = 'SaveYour Logo';
export const size = {
  width: 512,
  height: 512,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#2E7D32',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '24%',
          padding: '40px',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '80%', height: '80%' }}
        >
          {/* Umbrella Canopy */}
          <path
            d="M10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50H10Z"
            fill="white"
          />
          {/* Umbrella Handle */}
          <rect x="47.5" y="50" width="5" height="12" fill="white" />
          {/* Savings Coin */}
          <circle cx="50" cy="78" r="20" fill="#2E7D32" stroke="white" strokeWidth="5" />
          {/* Dollar Sign */}
          <path
            d="M48 84V86H52V84H53.5C54.3 84 55 83.3 55 82.5C55 81.7 54.3 81 53.5 81H48C47.2 81 46.5 80.3 46.5 79.5C46.5 78.7 47.2 78 48 78H52V76H48V78H46.5C45.7 78 45 78.7 45 79.5C45 80.3 45.7 81 46.5 81H52C52.8 81 53.5 81.7 53.5 82.5C53.5 83.3 52.8 84 52 84H48Z"
            fill="white"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
