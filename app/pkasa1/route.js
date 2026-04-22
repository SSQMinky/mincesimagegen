import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Get the text from the URL (?text=...)
    const text = searchParams.get('text') || 'Default Text';

    // Fetch the font file from your public folder or a remote URL
    const fontData = await fetch(
      new URL('../../public/fonts/garamond.ttf', import.meta.url)
    ).then((res) => res.arrayBuffer());

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'url(https://your-site.com/background.jpg)', // Your base image
            backgroundSize: 'cover',
          }}
        >
          <h1
            style={{
              fontSize: 80,
              fontFamily: 'Garamond',
              color: 'white',
              textAlign: 'center',
              textTransform: 'uppercase',
              // Creating the "Beveled" effect using complex text-shadows
              textShadow: `
                -1px -1px 0px #fff, 
                1px 1px 0px #000,
                2px 2px 5px rgba(0,0,0,0.5)
              `,
            }}
          >
            {text.replace(/_/g, ' ')}
          </h1>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          {
            name: 'Garamond',
            data: fontData,
            style: 'normal',
          },
        ],
      }
    );
  } catch (e) {
    return new Response(`Failed to generate image`, { status: 500 });
  }
}
