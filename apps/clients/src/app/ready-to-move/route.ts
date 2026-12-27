import { NextResponse } from "next/server";

/** Clean URL for the FMCSA "Ready To Move?" brochure PDF. */
export function GET() {
  return NextResponse.redirect(
    "https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/ReadytoMoveBrochure_2022Update.pdf",
  );
}
