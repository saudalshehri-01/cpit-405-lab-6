const path = location.pathname.replace(/[^/]*$/, '');
const form = document.querySelector('#comment-form');
const input = document.querySelector('#comment');
const like = document.querySelector('#like');
const dislike = document.querySelector('#dislike');
const commentsList = document.querySelector('#comments');

function readCookie(name) {
  const cookie = document.cookie.split('; ').find(entry => entry.startsWith(name + '='));
  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : '';
}

function saveCookie(name, value, maxAge = 604800) {
  document.cookie = name + '=' + encodeURIComponent(value) + '; Max-Age=' + maxAge
    + '; Path=' + path + '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
}

let vote = readCookie('lab6_vote');
let comments = [readCookie('lab6_comment')].filter(Boolean);

function render() {
  document.querySelector('#likes').textContent = Number(vote === 'like');
  document.querySelector('#dislikes').textContent = Number(vote === 'dislike');
  like.disabled = dislike.disabled = Boolean(vote);
  like.setAttribute('aria-pressed', vote === 'like');
  dislike.setAttribute('aria-pressed', vote === 'dislike');
  input.disabled = document.querySelector('#submit-comment').disabled = comments.length > 0;

  commentsList.replaceChildren();
  const item = document.createElement('li');
  item.textContent = comments[0] || 'No comments yet.';
  commentsList.append(item);
}

function castVote(choice) {
  if (readCookie('lab6_vote')) return;
  vote = choice;
  saveCookie('lab6_vote', vote);
  render();
}

like.onclick = () => castVote('like');
dislike.onclick = () => castVote('dislike');

form.addEventListener('submit', event => {
  event.preventDefault();
  const comment = input.value.trim();
  if (!comment || readCookie('lab6_comment')) return;
  comments = [comment];
  saveCookie('lab6_comment', comment);
  form.reset();
  render();
});

document.querySelector('#reset').onclick = () => {
  saveCookie('lab6_vote', '', 0);
  saveCookie('lab6_comment', '', 0);
  vote = '';
  comments = [];
  form.reset();
  render();
};

render();
