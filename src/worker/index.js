// Serves the static site and sends www.almonds.news to almonds.news.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.almonds.news') {
      url.hostname = 'almonds.news';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
