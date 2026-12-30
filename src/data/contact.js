export const contact = {
  email: 'info@masea.com.ng',
  phone: '0803 412 0108',
  phoneLink: 'tel:+2348034120108',
  address: 'Plot 9/10, Road 10 Olaolu Ajayi Close, GRA 3rd Extension, Ado Ekiti, Ekiti State',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Olaolu+Ajayi+Close%2C+GRA+3rd+Extension%2C+Ado+Ekiti%2C+Ekiti+State%2C+Nigeria',
};

// Opening hours by day (0 = Sunday), as [open, close] in 24-hour Nigerian time.
const weekday = [8, 18];
const openingHours = [null, weekday, weekday, weekday, weekday, weekday, [9, 14]];

export function isOpen(now = new Date()) {
  // Nigeria is UTC+1 all year.
  const lagos = new Date(now.getTime() + 60 * 60 * 1000);
  const hours = openingHours[lagos.getUTCDay()];
  return hours !== null && lagos.getUTCHours() >= hours[0] && lagos.getUTCHours() < hours[1];
}
