/* Keeps the Download button pointed at the newest release on GitHub.
   It asks GitHub's public API for the releases (pre-releases included), takes the newest one that isn't a draft,
   links the button to that release's .zip and puts the beta number in the button text.
   The beta number is read from the release name, e.g. "Patchdex 1.0 (4)" -> 4 (or the end of the tag, v1.0-4).
   If anything fails, the button keeps its plain link to the Releases page, so it always works. */
(function () {
  var btn = document.getElementById("pd-download");
  if (!btn) return;
  fetch("https://api.github.com/repos/patchdex/patchdex.github.io/releases?per_page=10", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (list) {
      var rel = list.filter(function (x) { return !x.draft; })[0];                 // newest release first
      var zip = rel && rel.assets.filter(function (a) { return /\.zip$/i.test(a.name); })[0];
      /* safety: only accept a download link on github.com under the patchdex account */
      if (!zip || zip.browser_download_url.indexOf("https://github.com/patchdex/") !== 0) return;
      var m = /\((\d+)\)/.exec(rel.name || "") || /-(\d+)$/.exec(rel.tag_name || "");
      btn.href = zip.browser_download_url;
      if (m) btn.textContent = "Download Beta " + m[1];
    })
    .catch(function () {});
})();
