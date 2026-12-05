/* 별 잇는 밤 스토어 링크 — 출시하면 해당 값만 true 로 바꾼다 (iOS·Android 따로 켤 수 있음) */
window.STARNIGHT_STORES = {
  ios: { live: true, url: "https://apps.apple.com/app/id6829614015" },
  android: { live: true, url: "https://play.google.com/store/apps/details?id=com.theostudio.starnight" }
};

/* 공유 링크(/get?utm_source=share&utm_content=daily 등)의 utm 을 스토어 주소로 넘긴다.
   Play: referrer → Firebase 첫 실행 캠페인 · App Store: pt/ct → ASC 앱 분석 캠페인.
   STARNIGHT_APPLE_PT(ASC 제공자 ID)가 비어 있으면 App Store 쪽은 넘기지 않는다. */
window.STARNIGHT_APPLE_PT = "";
(function () {
  var q;
  try { q = new URLSearchParams(location.search); } catch (e) { return; }
  function clean(v) { return (v || "").replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40); }
  var src = clean(q.get("utm_source"));
  if (!src) return;
  var med = clean(q.get("utm_medium")) || "referral", camp = clean(q.get("utm_campaign")), con = clean(q.get("utm_content"));
  var s = window.STARNIGHT_STORES;
  var ref = ["utm_source=" + src, "utm_medium=" + med];
  if (camp) ref.push("utm_campaign=" + camp);
  if (con) ref.push("utm_content=" + con);
  s.android.url += "&referrer=" + encodeURIComponent(ref.join("&"));
  var pt = clean(window.STARNIGHT_APPLE_PT);
  if (pt) s.ios.url += "?pt=" + pt + "&ct=" + (src + (con ? "-" + con : "")).slice(0, 40) + "&mt=8";
})();

(function () {
  var s = window.STARNIGHT_STORES;
  function apply() {
    var any = false;
    document.querySelectorAll("[data-store]").forEach(function (a) {
      var c = s[a.getAttribute("data-store")];
      if (!c || !c.live) return;
      any = true;
      a.href = c.url;
      a.removeAttribute("aria-disabled");
      a.rel = "noopener";
      var soon = a.querySelector("[data-soon]");
      if (soon) soon.remove();
    });
    if (any) document.querySelectorAll("[data-launch-badge]").forEach(function (b) { b.remove(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
