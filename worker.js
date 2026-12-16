
const TARGET = "https://nebulo-student-portal.ddns.berlin";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const target = new URL(TARGET);

    target.pathname = incoming.pathname;
    target.search = incoming.search;

    const headers = new Headers(request.headers);
    headers.set("Host", target.host);

    const response = await fetch(target.toString(), {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method)
        ? undefined
        : request.body,
      redirect: "follow"
    });

    const resultHeaders = new Headers(response.headers);
    resultHeaders.delete("content-security-policy");
    resultHeaders.delete("x-frame-options");

    return new Response(response.body, {
      status: response.status,
      headers: resultHeaders
    });
  }
};

