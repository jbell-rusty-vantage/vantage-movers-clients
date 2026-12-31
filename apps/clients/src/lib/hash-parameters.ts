/**
 * A redirect to "/tbm#quote" that appends its parameters produces
 * "/tbm#quote?ref_no=1", where the browser hides them in the fragment. This moves
 * them back into the query string: "/tbm?ref_no=1#quote".
 *
 * It runs inline while the HTML is parsed, before the form, Invoca or analytics
 * read the address, so it must stay plain JavaScript that every browser can run.
 */
export const RESTORE_HASH_PARAMETERS = `try{var l=location,m=/^(#[^?&]*)[?&]([^=]+=.*)$/.exec(l.hash);if(m)history.replaceState(history.state,"",l.pathname+(l.search?l.search+"&":"?")+m[2]+(m[1]==="#"?"":m[1]))}catch(e){}`;
