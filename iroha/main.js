document.addEventListener("DOMContentLoaded", () => {
  const currentVideo = document.getElementById("mv-player");
  const nextVideo = document.getElementById("mv-next");

  const sourceCurrent = currentVideo.querySelector("source");

  const videoList = [
    "../videos/mv1.mp4",
    "../videos/mv2.mp4",
    "../videos/mv3.mp4"
  ];

  let currentIndex = 0;

  function playNextVideo() {
    const nextIndex = (currentIndex + 1) % videoList.length;

    // 次動画セット（右側）
    nextVideo.src = videoList[nextIndex];
    nextVideo.style.left = "100%";         // ← 必ず右側に戻す
    nextVideo.classList.remove("slide-in"); // ← アニメーション状態リセット
    nextVideo.load();
    nextVideo.play();

    // 強制リフロー（アニメーション発火のため）
    void nextVideo.offsetWidth;

    // スライドイン開始
    nextVideo.classList.add("slide-in");

    // 1秒後に current を更新
    setTimeout(() => {
      sourceCurrent.src = videoList[nextIndex];
      currentVideo.load();
      currentVideo.play();

      currentIndex = nextIndex;

      // next を再び右に戻す（次のスライドのため）
      nextVideo.classList.remove("slide-in");
      nextVideo.style.left = "100%";
    }, 1000);
  }

  currentVideo.addEventListener("ended", playNextVideo);
});



// ================================
//  スクロール時にヘッダー縮小
// ================================
window.addEventListener('scroll', () => {
  const header = document.querySelector('.sticky-header');
  if (window.scrollY > 150) {
    header.classList.add('active');
  } else {
    header.classList.remove('active');
  }
});



// ================================
//  プロフィール画像のスムーズ切替
// ================================
document.addEventListener('DOMContentLoaded', () => {
  const profileImg = document.getElementById('iroha-img');

  const images = [
    '../images/iroha4-1.png',
    '../images/iroha4-2.png',
    '../images/iroha4-3.png',
    '../images/iroha4-4.png'
  ];

  let currentIndex = 0;
  const interval = 3000;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;

    profileImg.classList.add('fade-out');

    setTimeout(() => {
      profileImg.src = images[currentIndex];

      profileImg.classList.remove('fade-out');
      profileImg.classList.add('fade-in');

      setTimeout(() => {
        profileImg.classList.remove('fade-in');
      }, 400);
    }, 300);
  }, interval);
});



// ================================
//  プロフィールのスクロール演出
// ================================
document.addEventListener('DOMContentLoaded', function() {
  const items = document.querySelectorAll('.profile-text, .profile-image');

  function scrollAnimate() {
    const triggerBottom = window.innerHeight * 0.85;

    items.forEach(item => {
      if (item.getBoundingClientRect().top < triggerBottom) {
        item.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', scrollAnimate);
  scrollAnimate();
});


// ================================
//  推しポイントのスクロール演出
// ================================
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.charm-card');

  function scrollAnimate() {
    const triggerBottom = window.innerHeight * 0.85; // 画面の85%の位置

    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', scrollAnimate);
  scrollAnimate();
});



// ================================
// Opening Control（着地即終了・初回のみ）
// ================================
window.addEventListener("load", () => {
  const opening = document.getElementById("opening");
  if (!opening) return;

  // localStorageでフラグ確認
  const hasOpened = localStorage.getItem("openingShown");

  if (!hasOpened) {
    const LEAF_DURATION = 2000; // CSSと合わせる

    // 葉が着地した瞬間に消す
    setTimeout(() => {
      opening.style.opacity = "0";
    }, LEAF_DURATION);

    // フェード完了後に削除
    setTimeout(() => {
      opening.remove();
    }, LEAF_DURATION + 200);

    // 表示済フラグを保存
    localStorage.setItem("openingShown", "true");
  } else {
    // 2回目以降は即削除
    opening.remove();
  }
});


// ================================
// holoX
// ================================
document.querySelectorAll('.unit-link').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.dataset.target;
    const target = document.getElementById(targetId);

    if (!target) return;

    // 他を閉じる
    document.querySelectorAll('.unit-video-list').forEach(list => {
      if (list !== target) {
        list.classList.remove('active');
      }
    });

    // 開閉トグル
    const opened = target.classList.toggle('active');

    // 開いたらスクロール
    if (opened) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 150);
    }
  });
});








