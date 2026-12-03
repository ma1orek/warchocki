// The company homepage uses / for English and /pl for Polish.
// The application guide uses an unprefixed Polish path.
export function meraDestinations(code) {
  const origin = 'https://merarobotics.com'
  return {
    home: code === 'en' ? origin + '/' : origin + '/' + code,
    app: origin + (code === 'pl' ? '' : '/' + code) + '/aplikacja/',
  }
}
