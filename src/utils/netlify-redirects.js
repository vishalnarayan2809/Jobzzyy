export default function netlifyRedirects() {
  return {
    name: 'netlify-redirects',
    closeBundle() {
      console.log('Adding _redirects file for Netlify SPA routing');
      // This runs after the build and will be handled by the file system
      // The actual copying is done by copying public/_redirects to dist/_redirects
    }
  };
}
