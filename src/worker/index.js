// Serves the static site. Sends www.almonds.news and plain http to https://almonds.news.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.almonds.news' || (url.hostname === 'almonds.news' && url.protocol === 'http:')) {
      url.hostname = 'almonds.news';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
