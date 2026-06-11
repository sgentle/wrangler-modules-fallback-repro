import text from './html/includeme.html'

export default {
  async fetch(request) {
    return new Response(text, {headers: {'Content-Type': 'text/html'}})
  },
};
