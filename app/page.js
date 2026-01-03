// app/page.js
import getBannerData from '@/lib/wp-banner-api';
import {
  Container,
  Box,
  Button,
  Grid,
  Skeleton
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default async function Home() {
  const banner = await getBannerData();
  
  // Extract GIF URL and create optimized versions
  const gifUrl = banner.background;
  // Generate placeholder URL (you need to create placeholder.jpg files)
  const placeholderUrl = gifUrl ? gifUrl.replace('.gif', '-placeholder.jpg') : null;
  
  return (
    <>
      {/* Main Banner with Optimized Background */}
      <Box sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '100vh', md: '100vh' },
        display: 'flex',
        alignItems: 'center',
        // Fallback gradient loads INSTANTLY
        background: 'linear-gradient(135deg, #0a1929 0%, #1a3a5f 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
      }}>
        {/* Critical: Placeholder image loads FIRST */}
        {placeholderUrl && (
          <Box
            component="img"
            src={placeholderUrl}
            alt="Background"
            loading="eager"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.5,
              filter: 'blur(5px)',
              zIndex: 0,
            }}
          />
        )}
        
        {/* GIF loads AFTER placeholder (lazy) */}
        {gifUrl && (
          <Box
            component="img"
            src={gifUrl}
            alt="Animated background"
            loading="lazy"
            decoding="async"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.7,
              zIndex: 1,
            }}
          />
        )}
        
        {/* Dark overlay for better text contrast */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(10, 25, 41, 0.6)',
          zIndex: 2
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
          <Grid container justifyContent="center">
            <Grid item xs={12} md={10} lg={8}>
              <Box sx={{ 
                py: { xs: 8, md: 12 },
                textAlign: 'center',
                color: 'white'
              }}>
                {/* Welcome Tag */}
                {banner.welcomeText ? (
                  <Box
                    sx={{
                      display: 'inline-block',
                      backgroundColor: 'transparent',
                      color: '#ff9800',
                      fontWeight: 600,
                      mb: { xs: 2, md: 3 },
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      padding: '8px 0',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '60px',
                        height: '2px',
                        backgroundColor: '#ff9800'
                      }
                    }}
                  >
                    {banner.welcomeText}
                  </Box>
                ) : (
                  <Skeleton variant="text" width={150} height={30} sx={{ mx: 'auto', mb: 3 }} />
                )}
                
                {/* Main Heading */}
                {banner.mainHeading ? (
                  <Box
                    component="h1"
                    sx={{
                      fontWeight: 800,
                      mb: { xs: 2, md: 3 },
                      fontSize: { 
                        xs: '2.5rem', 
                        sm: '3.5rem', 
                        md: '4rem',
                        lg: '4.5rem' 
                      },
                      lineHeight: 1.1,
                      letterSpacing: '-0.5px',
                      color: 'white',
                      margin: '0 auto',
                      maxWidth: '900px',
                      '& br': {
                        display: { xs: 'none', md: 'block' }
                      }
                    }}
                    dangerouslySetInnerHTML={{ __html: banner.mainHeading }}
                  />
                ) : (
                  <Skeleton variant="text" width="100%" height={120} sx={{ mx: 'auto', mb: 3 }} />
                )}
                
                {/* Divider Line */}
                <Box sx={{
                  width: '80px',
                  height: '3px',
                  backgroundColor: '#ff9800',
                  margin: { xs: '24px auto', md: '32px auto' },
                  borderRadius: '2px'
                }} />
                
                {/* Sub Heading */}
                {banner.subHeading ? (
                  <Box
                    component="div"
                    sx={{
                      mb: { xs: 4, md: 5 },
                      fontWeight: 400,
                      fontSize: { 
                        xs: '1.125rem', 
                        md: '1.5rem',
                        lg: '1.75rem' 
                      },
                      lineHeight: 1.6,
                      color: 'rgba(255, 255, 255, 0.95)',
                      maxWidth: '800px',
                      margin: '0 auto',
                      '& span': {
                        color: '#ff9800',
                        fontWeight: 600
                      },
                      '& br': {
                        display: { xs: 'none', md: 'block' }
                      }
                    }}
                    dangerouslySetInnerHTML={{ __html: banner.subHeading }}
                  />
                ) : (
                  <Skeleton variant="text" width="90%" height={80} sx={{ mx: 'auto', mb: 5 }} />
                )}
                
                {/* CTA Button */}
                {banner.button?.text ? (
                  <Button
                    variant="contained"
                    size="large"
                    href={banner.button.href}
                    target={banner.button.target || '_self'}
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#ff9800',
                      color: '#000',
                      borderRadius: '50px',
                      px: { xs: 4, md: 6 },
                      py: { xs: 1.25, md: 1.5 },
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      fontWeight: 700,
                      textTransform: 'none',
                      boxShadow: '0 10px 30px rgba(255, 152, 0, 0.4)',
                      minWidth: '220px',
                      height: '56px',
                      '&:hover': {
                        backgroundColor: '#ffb74d',
                        boxShadow: '0 15px 40px rgba(255, 152, 0, 0.6)',
                        transform: 'translateY(-3px)'
                      },
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      zIndex: 2
                    }}
                  >
                    {banner.button.text}
                  </Button>
                ) : (
                  <Skeleton 
                    variant="rounded" 
                    width={220} 
                    height={56} 
                    sx={{ 
                      mx: 'auto',
                      borderRadius: '50px'
                    }} 
                  />
                )}
                
                {/* Spacing at bottom */}
                <Box sx={{ height: { xs: 20, md: 40 } }} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}

export const revalidate = 0;