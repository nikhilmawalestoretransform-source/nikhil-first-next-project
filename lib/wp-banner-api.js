/**
 * Material UI WordPress Banner API - With Image Fetching
 */

const WORDPRESS_URL = process.env.WORDPRESS_URL || 'https://storetransform.com';
const HOMEPAGE_ID = process.env.HOMEPAGE_ID || 7410;

export default async function getBannerData() {
  try {
    console.log(`🔄 Fetching banner data from WordPress...`);
    
    // 1. Fetch page data
    const pageResponse = await fetch(
      `${WORDPRESS_URL}/wp-json/wp/v2/pages/${HOMEPAGE_ID}`,
      {
        cache: 'no-store', // Real-time data
        headers: { 'Content-Type': 'application/json' },
      }
    );

    if (!pageResponse.ok) {
      throw new Error(`WordPress API error ${pageResponse.status}`);
    }

    const pageData = await pageResponse.json();
    
    if (!pageData.acf) {
      throw new Error('ACF data not found');
    }

    // 2. Fetch background image if ID exists
    let backgroundImageUrl = null;
    const backgroundImageId = pageData.acf.background_image_section_1;
    
    if (backgroundImageId) {
      try {
        console.log(`📷 Fetching background image ID: ${backgroundImageId}`);
        const mediaResponse = await fetch(
          `${WORDPRESS_URL}/wp-json/wp/v2/media/${backgroundImageId}`,
          {
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
          }
        );
        
        if (mediaResponse.ok) {
          const mediaData = await mediaResponse.json();
          backgroundImageUrl = mediaData.source_url;
          console.log(`✅ Background image URL: ${backgroundImageUrl}`);
        } else {
          console.warn(`⚠️ Could not fetch image ID ${backgroundImageId}`);
        }
      } catch (mediaError) {
        console.warn(`⚠️ Image fetch error:`, mediaError.message);
      }
    }

    // 3. Format and return data
    return {
      background: backgroundImageUrl,
      welcomeText: pageData.acf.welcome_text,
      mainHeading: pageData.acf.tranceform_your_text,
      subHeading: pageData.acf.tranceform_your_sub_text,
      button: {
        text: pageData.acf.banner_button?.title,
        href: pageData.acf.banner_button?.url,
        target: pageData.acf.banner_button?.target || '_self',
      },
      sideImage: pageData.acf.sider_image,
      metadata: {
        lastFetched: new Date().toISOString(),
        pageId: pageData.id,
        wordpressModified: pageData.modified,
        backgroundImageId: backgroundImageId,
        hasBackgroundImage: !!backgroundImageUrl
      }
    };
    
  } catch (error) {
    console.error('[Banner API Error]:', error);
    throw error;
  }
}