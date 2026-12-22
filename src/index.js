export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cf = request.cf || {};

    if (url.pathname === "/api/whoami") {
      return Response.json({
        ip: request.headers.get("cf-connecting-ip"),
        country: cf.country,
        city: cf.city,
        colo: cf.colo,
        asn: cf.asn,
        isp: cf.asOrganization,
        http: cf.httpProtocol,
        tls: cf.tlsVersion
      }, { headers: { "cache-control": "no-store" } });
    }

    if (url.pathname === "/go") {
      // ?country= is a lab-only override for testing
      const country = url.searchParams.get("country") || cf.country;
      const location = country === "IN" ? "/in" : "/intl";
      return new Response(null, {
        status: 302,
        headers: { location, "cache-control": "no-store" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};