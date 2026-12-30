/** Strip a display phone number down to a tel: href. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^0-9]/g, "")}`;
