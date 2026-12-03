import { NextResponse } from "next/server";

/** Clean URL for the FMCSA "Ready To Move?" brochure PDF. */
export function GET() {
  return NextResponse.redirect(
    "https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/docs/Ready_To_Move_Brochure_2006.pdf",
  );
}
