export function embedUrl(id) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error('ID inválido');
  return `https://www.youtube-nocookie.com/embed/${id}`;
}
export function activatePlayers(root) {
  for (const box of root.querySelectorAll('.av-player')) {
    const button = box.querySelector('.av-load');
    if (!button) continue;
    button.addEventListener('click', () => {
      const frame = root.createElement('iframe');
      frame.src = embedUrl(box.dataset.videoId);
      frame.title = box.dataset.videoTitle || 'Vídeo de YouTube';
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      box.replaceChildren(frame);
      frame.focus();
    }, {once:true});
  }
}
if (typeof document !== 'undefined') activatePlayers(document);
