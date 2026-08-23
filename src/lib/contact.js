// rot13-encoded so the address never appears as plain text in the
// server-rendered HTML or a naive text scan of the bundle — it only
// exists once someone asks for it.
const ENCODED_EMAIL = "qrnapznlar@tznvy.pbz";

const rot13 = (str) =>
  str.replace(/[a-zA-Z]/g, (c) =>
    String.fromCharCode(
      (c <= "Z" ? 90 : 122) >= c.charCodeAt(0) + 13
        ? c.charCodeAt(0) + 13
        : c.charCodeAt(0) - 13
    )
  );

export const getEmail = () => rot13(ENCODED_EMAIL);
