/* =========================================================
   좋아요 ♡
   ========================================================= */

// ▼▼▼ 구글 Apps Script "웹 앱 URL"(…/exec)을 따옴표 안에 붙여 넣으세요. ▼▼▼
const LIKE_API_URL = "https://script.google.com/macros/s/AKfycbxgLMGS7rQsplx7Fh0WIE-1Dgu2ibhbSy8jptpUs6kV35UTiGwFLSduhqtGTVdlca7B1w/exec";
// ▲▲▲ 비워 두면 하트가 각자의 브라우저에만 저장되고, 개수는 보이지 않아요. ▲▲▲


(() => {
  const API = LIKE_API_URL.trim();
  const LIKED_KEY = "albumLikes.liked";
  const DEVICE_KEY = "albumLikes.device";

  const list = document.getElementById("album-list");
  const featured = document.getElementById("featured-album");
  const detail = document.getElementById("detail-content");

  if (!list || !featured || !detail) return;


  /* ---------- 저장 ---------- */

  function readStorage(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function writeStorage(key, value) {
    try { localStorage.setItem(key, value); } catch { /* 저장이 막힌 브라우저 */ }
  }

  function loadLiked() {
    try {
      const saved = JSON.parse(readStorage(LIKED_KEY));
      return new Set(Array.isArray(saved) ? saved.map(String) : []);
    } catch {
      return new Set();
    }
  }

  // 같은 브라우저에서 한 앨범에 한 번만 세기 위한 임의의 번호 (개인정보 아님)
  function getDeviceId() {
    let id = readStorage(DEVICE_KEY);

    if (!/^d-[a-z0-9]{16,40}$/.test(id || "")) {
      const bytes = crypto.getRandomValues(new Uint8Array(12));
      id = "d-" + [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
      writeStorage(DEVICE_KEY, id);
    }

    return id;
  }

  const device = getDeviceId();
  const liked = loadLiked();        // 화면에 보이는 내 하트
  const confirmed = new Set(liked); // 서버에 저장된 것으로 확인된 내 하트
  const counts = new Map();         // 앨범별 전체 좋아요 수
  const sending = new Set();
  const changedAt = new Map();

  function saveLiked() {
    writeStorage(LIKED_KEY, JSON.stringify([...liked]));
  }


  /* ---------- 화면 ---------- */

  const HEART = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.4C7.2 16.7 3.2 13.2 3.2 9.1c0-2.7 2.1-4.7 4.6-4.7 1.7 0 3.3 1 4.2 2.5.9-1.5 2.5-2.5 4.2-2.5 2.5 0 4.6 2 4.6 4.7 0 4.1-4 7.6-8.8 11.3z"/>
    </svg>
  `;

  function createRow(id, place) {
    const row = document.createElement("div");
    row.className = `like-row like-row-${place}`;
    row.innerHTML = `
      <button type="button" class="like-button">${HEART}</button>
      <span class="like-count" aria-live="polite"></span>
    `;
    row.dataset.like = id;
    paintRow(row);
    return row;
  }

  function paintRow(row) {
    const id = row.dataset.like;
    const on = liked.has(id);
    const button = row.querySelector(".like-button");
    const label = row.querySelector(".like-count");

    button.classList.toggle("liked", on);
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", on ? "좋아요 취소" : "좋아요");

    let text = "";

    if (counts.has(id)) {
      const n = counts.get(id);

      if (row.classList.contains("like-row-detail")) {
        text = n > 0
          ? `좋아요 ${n.toLocaleString("ko-KR")}개`
          : "첫 번째 좋아요를 눌러 주세요";
      } else {
        text = n.toLocaleString("ko-KR");
      }
    }

    label.textContent = text;
  }

  function paintAll() {
    document.querySelectorAll(".like-row").forEach(paintRow);
  }

  function addListHearts() {
    list.querySelectorAll(".album-card[data-student]").forEach(card => {
      if (!card.querySelector(".like-row")) {
        card.append(createRow(card.dataset.student, "card"));
      }
    });
  }

  function addFeaturedHeart() {
    const card = featured.querySelector(".featured-card[data-student]");
    const copy = card?.querySelector(".featured-copy");

    if (copy && !copy.querySelector(".like-row")) {
      copy.append(createRow(card.dataset.student, "featured"));
    }
  }

  function addDetailHeart(id) {
    const cover = detail.querySelector(".detail-cover");

    if (cover && !detail.querySelector(".like-row")) {
      cover.dataset.likeCover = id;
      cover.after(createRow(id, "detail"));
    }
  }

  // 검색·장르 선택으로 목록이 다시 그려져도 하트를 다시 붙입니다.
  new MutationObserver(addListHearts).observe(list, { childList: true });
  new MutationObserver(addFeaturedHeart).observe(featured, { childList: true });

  const originalOpenAlbum = window.openAlbum;

  window.openAlbum = function (studentNumber) {
    originalOpenAlbum(studentNumber);
    addDetailHeart(String(studentNumber));
    refresh();
  };

  function pop(button) {
    button.classList.remove("pop");
    void button.offsetWidth; // 애니메이션 다시 시작
    button.classList.add("pop");
  }

  // 자켓을 두 번 눌렀을 때 크게 나타나는 하트
  function burst(cover) {
    const box = cover.getBoundingClientRect();
    const heart = document.createElement("div");

    heart.className = "like-burst";
    heart.innerHTML = HEART;
    heart.style.left = `${box.left + window.scrollX + box.width / 2}px`;
    heart.style.top = `${box.top + window.scrollY + box.height / 2}px`;

    document.body.append(heart);
    setTimeout(() => heart.remove(), 900);
  }

  let toastTimer;

  function toast(message) {
    let box = document.querySelector(".like-toast");

    if (!box) {
      box = document.createElement("div");
      box.className = "like-toast";
      box.setAttribute("role", "status");
      document.body.append(box);
    }

    box.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.remove(), 3000);
  }


  /* ---------- 서버(구글 시트) ---------- */

  async function request(url, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(url, {
        ...options,
        credentials: "omit", // 여러 구글 계정으로 로그인해도 오류가 나지 않도록
        cache: "no-store",
        signal: controller.signal
      });
      const data = await response.json();

      if (!response.ok || !data.ok) throw new Error("like request failed");

      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  let lastRefresh = 0;

  async function refresh() {
    if (!API || Date.now() - lastRefresh < 5000) return;

    const started = Date.now();
    lastRefresh = started;

    try {
      const url = new URL(API);
      url.searchParams.set("device", device);
      url.searchParams.set("t", started);

      const data = await request(url);
      const mine = new Set(data.mine);
      const ids = [teacherAlbum, ...albums].map(album => album.student);

      ids.forEach(id => {
        // 그 사이에 내가 누른 앨범은 덮어쓰지 않음
        if (sending.has(id) || (changedAt.get(id) || 0) >= started) return;

        counts.set(id, Number(data.counts[id]) || 0);

        if (mine.has(id)) {
          liked.add(id);
          confirmed.add(id);
        } else {
          liked.delete(id);
          confirmed.delete(id);
        }
      });

      saveLiked();
      paintAll();
    } catch (error) {
      console.warn("좋아요 수를 불러오지 못했어요.", error);
    }
  }

  function setLocal(id, on) {
    if (liked.has(id) === on) return;

    if (on) liked.add(id);
    else liked.delete(id);

    if (counts.has(id)) {
      counts.set(id, Math.max(0, counts.get(id) + (on ? 1 : -1)));
    }

    changedAt.set(id, Date.now());
    saveLiked();
    paintAll();
  }

  async function send(id) {
    if (!API || sending.has(id)) return;

    sending.add(id);

    try {
      let wanted;
      let data;

      // 빠르게 여러 번 눌러도 마지막 상태가 저장되도록 반복
      do {
        wanted = liked.has(id);
        data = await request(API, {
          method: "POST",
          body: new URLSearchParams({
            album: id,
            device,
            liked: wanted ? "1" : "0"
          })
        });

        if (wanted) confirmed.add(id);
        else confirmed.delete(id);
      } while (liked.has(id) !== wanted);

      counts.set(id, Number(data.counts[id]) || 0);
    } catch (error) {
      console.warn("좋아요를 저장하지 못했어요.", error);
      setLocal(id, confirmed.has(id));
      toast("좋아요를 저장하지 못했어요. 잠시 후 다시 눌러 주세요.");
    } finally {
      changedAt.set(id, Date.now());
      sending.delete(id);
      saveLiked();
      paintAll();
    }
  }

  function like(id, on) {
    setLocal(id, on);
    send(id);
  }


  /* ---------- 누르기 ---------- */

  // 하트를 눌렀을 때는 앨범 상세 화면이 열리지 않게 먼저 처리합니다.
  document.addEventListener("click", event => {
    const row = event.target.closest(".like-row");

    if (!row) return;

    event.stopPropagation();

    const button = event.target.closest(".like-button");

    if (!button) return;

    const id = row.dataset.like;
    like(id, !liked.has(id));
    pop(button);
  }, true);

  document.addEventListener("keydown", event => {
    if (event.target.closest(".like-row")) event.stopPropagation();
  }, true);

  // 인스타그램처럼 상세 화면의 자켓을 두 번 누르면 좋아요
  let lastTap = 0;

  detail.addEventListener("click", event => {
    const cover = event.target.closest(".detail-cover");

    if (!cover) return;

    const now = Date.now();

    if (now - lastTap > 400) {
      lastTap = now;
      return;
    }

    lastTap = 0;
    like(cover.dataset.likeCover, true);
    burst(cover);

    const button = detail.querySelector(".like-button");
    if (button) pop(button);
  });


  /* ---------- 시작 ---------- */

  addListHearts();
  addFeaturedHeart();
  refresh();

  // 다른 사람이 누른 좋아요도 반영
  setInterval(() => {
    if (!document.hidden) refresh();
  }, 60000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
})();
