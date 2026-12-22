/** A certificate's date in Arabic; UTC, so the server and every viewer print the same day. */
export const certificateDate = (iso: string) =>
  new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
