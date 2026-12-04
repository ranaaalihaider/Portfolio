(function () {
  'use strict';

  /* ========================================================================
     1. Theme Toggle & Mobile Menu
     ======================================================================== */
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('pptrm-theme', next);
      } catch (e) {}
    });
  }

  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mainNav = document.getElementById('mainNav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     2. Auto-Advancing Hero Showcase Slider (Simple Prev/Next + Auto-Slide)
     ======================================================================== */
  var showcase = document.getElementById('heroShowcase');
  var slides = showcase ? Array.prototype.slice.call(showcase.querySelectorAll('.showcase-slide')) : [];
  var dots = showcase ? Array.prototype.slice.call(showcase.querySelectorAll('.slider-dot')) : [];
  var prevBtn = document.getElementById('sliderPrev');
  var nextBtn = document.getElementById('sliderNext');
  var progressFill = document.getElementById('sliderProgressFill');

  var SLIDE_DURATION_MS = 6000;
  var activeIndex = 0;
  var elapsedMs = 0;
  var lastTick = performance.now();

  function setSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    elapsedMs = 0;

    slides.forEach(function (slide, idx) {
      var active = idx === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });

    dots.forEach(function (dot, idx) {
      dot.classList.toggle('is-active', idx === activeIndex);
    });

    if (progressFill) {
      progressFill.style.width = '0%';
    }
  }

  function tickSlider(now) {
    var delta = Math.min(now - lastTick, 120);
    lastTick = now;

    if (slides.length > 1) {
      elapsedMs += delta;
      if (progressFill) {
        var pct = Math.min(100, (elapsedMs / SLIDE_DURATION_MS) * 100);
        progressFill.style.width = pct.toFixed(1) + '%';
      }
      if (elapsedMs >= SLIDE_DURATION_MS) {
        setSlide(activeIndex + 1);
      }
    }
    requestAnimationFrame(tickSlider);
  }

  if (showcase && slides.length) {
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-slide-to'), 10);
        if (!isNaN(idx)) setSlide(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        setSlide(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        setSlide(activeIndex + 1);
      });
    }

    // Touch swipe support on mobile
    var touchStartX = 0;
    showcase.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });

    showcase.addEventListener('touchend', function (e) {
      if (!touchStartX || !e.changedTouches.length) return;
      var diff = e.changedTouches[0].clientX - touchStartX;
      touchStartX = 0;
      if (Math.abs(diff) > 48) {
        setSlide(diff < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }, { passive: true });

    setSlide(0);
    requestAnimationFrame(tickSlider);
  }

  /* ========================================================================
     3. Synchronized Live Interface Animations (PPT Slides, Timer, File Queue)
     ======================================================================== */
  var pptDeckSlides = Array.prototype.slice.call(document.querySelectorAll('.ppt-deck-slide'));
  var simMobSlidePill = document.getElementById('simMobSlidePill');
  var simDesktopSlideCounter = document.getElementById('simDesktopSlideCounter');
  var simSpeakerNotes = document.getElementById('simSpeakerNotes');
  var simWsCmd = document.getElementById('simWsCmd');
  var simTimer = document.getElementById('simTimer');

  var deckMeta = [
    {
      num: 3,
      cmd: 'presentation.next',
      note: 'Highlight the 38% Q4 adoption jump after introducing zero-config QR pairing and sub-pixel trackpad smoothing.'
    },
    {
      num: 4,
      cmd: 'pointer.laser',
      note: 'Walk through the zero-cloud transport ports: UDP 8081 discovery, WS 8080 control, HTTP 8082 files, plus Bluetooth SPP.'
    },
    {
      num: 5,
      cmd: 'presentation.state',
      note: 'Demo live click-through slide annotations and instant tap-to-jump thumbnails before opening Q&A.'
    }
  ];

  var currentDeckIdx = 0;
  function advancePptSimulation() {
    if (!pptDeckSlides.length) return;
    currentDeckIdx = (currentDeckIdx + 1) % pptDeckSlides.length;
    pptDeckSlides.forEach(function (el, idx) {
      el.classList.toggle('is-visible', idx === currentDeckIdx);
    });
    var info = deckMeta[currentDeckIdx];
    if (simMobSlidePill) simMobSlidePill.textContent = 'Slide ' + info.num + ' / 18';
    if (simDesktopSlideCounter) simDesktopSlideCounter.textContent = 'Slide ' + info.num + ' of 18';
    if (simSpeakerNotes) simSpeakerNotes.textContent = info.note;
    if (simWsCmd) simWsCmd.textContent = info.cmd;
  }

  setInterval(advancePptSimulation, 3400);

  // Live ticking presenter stopwatch
  var timerSeconds = 4 * 60 + 18;
  setInterval(function () {
    timerSeconds += 1;
    if (simTimer) {
      var mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
      var secs = String(timerSeconds % 60).padStart(2, '0');
      simTimer.textContent = mins + ':' + secs;
    }
  }, 1000);

  // Live synchronized File Transfer progress animation (Slide 2)
  var simUploadPct = document.getElementById('simUploadPct');
  var simUploadBar = document.getElementById('simUploadBar');
  var simWinPct = document.getElementById('simWinPct');
  var simWinBar = document.getElementById('simWinBar');
  var uploadProgress = 34;

  setInterval(function () {
    uploadProgress += 4;
    if (uploadProgress > 100) uploadProgress = 18;
    var pctStr = uploadProgress + '%';
    if (simUploadPct) simUploadPct.textContent = pctStr;
    if (simUploadBar) simUploadBar.style.width = pctStr;
    if (simWinPct) simWinPct.textContent = pctStr;
    if (simWinBar) simWinBar.style.width = pctStr;
  }, 240);

  /* ========================================================================
     4. Automatic Release Fetcher (GitHub Releases API + Fallback)
     ======================================================================== */
  var config = window.RELEASE_CONFIG || {};
  var fallback = config.fallback || {
    version: 'v2.0.0',
    releaseDate: 'Latest Release',
    android: { filename: 'PPT_Remote_and_Mouse.apk', size: '50.8 MB', url: '' },
    windowsInstaller: { filename: 'PPT_Remote_and_Mouse_Setup_v2.0.exe', size: '17.6 MB', url: '' },
    windowsPortable: { filename: 'PPT_Remote_and_Mouse.exe', size: '21.8 MB', url: '' }
  };

  var activeRelease = {
    version: fallback.version || 'v2.0.0',
    releaseDate: fallback.releaseDate || 'Latest Release',
    releasePageUrl: fallback.releasePageUrl || '',
    android: Object.assign({}, fallback.android),
    windowsInstaller: Object.assign({}, fallback.windowsInstaller),
    windowsPortable: Object.assign({}, fallback.windowsPortable),
    notes: null
  };

  function formatBytes(bytes) {
    if (!bytes || isNaN(bytes)) return '';
    var mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + ' MB';
  }

  function formatDate(isoStr) {
    if (!isoStr) return '';
    try {
      var d = new Date(isoStr);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function setTextAll(selector, value) {
    if (!value) return;
    document.querySelectorAll(selector).forEach(function (el) {
      el.textContent = value;
    });
  }

  function applyReleaseToUI(rel, sourceLabel) {
    setTextAll('[data-version-badge]', rel.version);
    setTextAll('[data-version-text]', rel.version);
    setTextAll('[data-android-version]', rel.androidVersion || rel.version);
    setTextAll('[data-windows-version]', rel.windowsVersion || rel.version);
    setTextAll('[data-release-date]', rel.releaseDate || rel.version);
    setTextAll('[data-release-date-label]', rel.releaseDate || 'Latest Release');

    if (rel.android) {
      setTextAll('[data-android-filename]', rel.android.filename);
      setTextAll('[data-android-size]', rel.android.size);
    }
    if (rel.windowsInstaller) {
      setTextAll('[data-windows-filename]', rel.windowsInstaller.filename);
      setTextAll('[data-windows-size]', rel.windowsInstaller.size);
    }
    if (rel.windowsPortable) {
      setTextAll('[data-portable-filename]', rel.windowsPortable.filename);
      setTextAll('[data-portable-size]', rel.windowsPortable.size);
    }

    // Wire direct download hrefs where available
    document.querySelectorAll('[data-download-trigger]').forEach(function (el) {
      var kind = el.getAttribute('data-download-trigger');
      var asset =
        kind === 'android' ? rel.android :
        kind === 'windows-installer' ? rel.windowsInstaller :
        rel.windowsPortable;

      if (asset && asset.url) {
        el.setAttribute('href', asset.url);
        el.setAttribute('download', asset.filename || '');
      }
    });

    // Update release notes if fetched from GitHub
    var notesList = document.getElementById('releaseNotesList');
    if (notesList && Array.isArray(rel.notes) && rel.notes.length) {
      notesList.innerHTML = '';
      rel.notes.slice(0, 6).forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        notesList.appendChild(li);
      });
    }

    var allRelLink = document.getElementById('allReleasesLink');
    if (allRelLink && rel.releasePageUrl) {
      allRelLink.href = rel.releasePageUrl;
      allRelLink.hidden = false;
    }

    var syncStatus = document.getElementById('releaseSyncStatus');
    if (syncStatus && sourceLabel) {
      syncStatus.textContent = sourceLabel;
    }
  }

  function parseReleaseBullets(body) {
    if (!body || typeof body !== 'string') return null;
    var lines = body
      .split(/\r?\n/)
      .map(function (l) { return l.trim(); })
      .filter(function (l) { return /^[-*•]\s+/.test(l); })
      .map(function (l) { return l.replace(/^[-*•]\s+/, '').replace(/\*\*/g, ''); });
    return lines.length ? lines : null;
  }

  function applyGitHubPayload(data) {
    if (!data || !data.tag_name) return;
    var assets = Array.isArray(data.assets) ? data.assets : [];

    var apkAsset = assets.find(function (a) {
      return /\.apk$/i.test(a.name || '');
    });

    var exeAssets = assets.filter(function (a) {
      return /\.exe$/i.test(a.name || '');
    });

    var installerAsset = exeAssets.find(function (a) {
      return /(setup|installer)/i.test(a.name || '');
    }) || exeAssets[0];

    var portableAsset = exeAssets.find(function (a) {
      return a !== installerAsset;
    }) || installerAsset;

    activeRelease.version = data.tag_name;
    activeRelease.releaseDate = formatDate(data.published_at) || data.tag_name;
    activeRelease.releasePageUrl = data.html_url || '';
    activeRelease.notes = parseReleaseBullets(data.body);

    if (apkAsset) {
      activeRelease.android = {
        filename: apkAsset.name,
        size: formatBytes(apkAsset.size),
        url: apkAsset.browser_download_url
      };
    }

    if (installerAsset) {
      activeRelease.windowsInstaller = {
        filename: installerAsset.name,
        size: formatBytes(installerAsset.size),
        url: installerAsset.browser_download_url
      };
    }

    if (portableAsset) {
      activeRelease.windowsPortable = {
        filename: portableAsset.name,
        size: formatBytes(portableAsset.size),
        url: portableAsset.browser_download_url
      };
    }

    applyReleaseToUI(
      activeRelease,
      'Live from GitHub Releases · ' + activeRelease.version + ' (' + activeRelease.releaseDate + ')'
    );
  }

  function applyServerPayload(data) {
    if (!data || !data.version) return;
    activeRelease.version = data.version;
    activeRelease.androidVersion = data.androidVersion || data.version;
    activeRelease.windowsVersion = data.windowsVersion || data.version;
    activeRelease.releaseDate = data.releaseDate || data.version;
    activeRelease.releasePageUrl = data.releasePageUrl || activeRelease.releasePageUrl;
    if (Array.isArray(data.notes) && data.notes.length) {
      activeRelease.notes = data.notes;
    }
    if (data.android && data.android.url) {
      activeRelease.android = data.android;
    }
    if (data.windowsInstaller && data.windowsInstaller.url) {
      activeRelease.windowsInstaller = data.windowsInstaller;
    }
    if (data.windowsPortable && data.windowsPortable.url) {
      activeRelease.windowsPortable = data.windowsPortable;
    }

    applyReleaseToUI(
      activeRelease,
      'Live from GitHub Releases · Android ' +
        activeRelease.androidVersion +
        ' / Windows ' +
        activeRelease.windowsVersion
    );
  }

  // Initial render with fallback data
  applyReleaseToUI(activeRelease, null);

  // Fetch latest releases via server-side API (no browser rate limit or stale cache)
  var apiEndpoint = (config.apiEndpoint || '').trim();
  var owner = (config.githubOwner || '').trim();
  var repo = (config.githubRepo || '').trim();

  function fetchDirectFromGitHub() {
    if (!owner || !repo) return;
    fetch('https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/releases/latest', {
      headers: { 'Accept': 'application/vnd.github+json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        applyGitHubPayload(data);
      })
      .catch(function () {
        // Silently retain fallback metadata
      });
  }

  if (apiEndpoint && window.location.protocol !== 'file:') {
    fetch(apiEndpoint, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        applyServerPayload(data);
      })
      .catch(function () {
        fetchDirectFromGitHub();
      });
  } else {
    fetchDirectFromGitHub();
  }

  /* ========================================================================
     5. Direct Download Handler + Setup Modal (only if URLs aren't wired yet)
     ======================================================================== */
  var modal = document.getElementById('downloadModal');
  var modalTargetName = document.getElementById('modalTargetName');
  var closeModalBtn = document.getElementById('closeModalBtn');
  var modalOkBtn = document.getElementById('modalOkBtn');

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  document.querySelectorAll('[data-download-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var kind = btn.getAttribute('data-download-trigger');
      var asset =
        kind === 'android' ? activeRelease.android :
        kind === 'windows-installer' ? activeRelease.windowsInstaller :
        activeRelease.windowsPortable;

      if (asset && asset.url) {
        // Direct download URL is configured — allow native immediate download
        return;
      }

      e.preventDefault();
      if (modal && modalTargetName) {
        modalTargetName.textContent = (asset && asset.filename) ? asset.filename : 'this release file';
        modal.hidden = false;
      }
    });
  });
})();
