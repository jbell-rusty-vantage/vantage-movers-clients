import { NextResponse } from "next/server";

/** Clean URL for the FMCSA "Your Rights and Responsibilities" PDF. */
export function GET() {
  return NextResponse.redirect(
    "https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/RightsandResponsibilitiesBooklet_2022Update.pdf",
  );
}
