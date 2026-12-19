(function () {
  const TAG = '[DIY-JS]';
  console.log(TAG, '外部脚本已开始执行', new Date().toLocaleTimeString());

  function injectStyle() {
    const STYLE_ID = 'diy-js-style';
    let s = document.getElementById(STYLE_ID);
    if (s) {
      console.log(TAG, '样式已存在，跳过重复注入');
      return;
    }

    s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = `
      .Page-sidebar .containerwb,
      .Page-sidebar .containerwb * {
        max-width: 100% !important;
        box-sizing: border-box !important;
        height: auto !important;
      }
      .Page-sidebar .containerwb {
        overflow: visible !important;
        max-height: none !important;
      }
      .Page-sidebar .containerwb .backgrwb {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 6px 10px !important;
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
        position: relative !important;
      }
      .Page-sidebar .containerwb .backgrwb > div {
        flex: 1 1 140px !important;
        min-width: 0 !important;
      }
      .Page-sidebar .containerwb .avatarwb,
      .Page-sidebar .containerwb .AvatarEditor {
        display: flex !important;
        justify-content: center !important;
      }
      .Page-sidebar .containerwb .Avatar {
        width: 64px !important;
        height: 64px !important;
        object-fit: cover !important;
      }
      .Page-sidebar .containerwb .contentwb {
        flex: 1 1 140px !important;
        min-width: 0 !important;
        width: auto !important;
        height: auto !important;
        overflow: visible !important;
      }
      .Page-sidebar .containerwb .circletop,
      .Page-sidebar .containerwb .iconbadge,
      .Page-sidebar .containerwb .ulwb {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 4px 8px !important;
        justify-content: center !important;
        align-items: center !important;
        list-style: none !important;
        padding: 0 !important;
        margin: 0 !important;
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
      }
      .Page-sidebar .containerwb .iconbadge li,
      .Page-sidebar .containerwb .circletop a,
      .Page-sidebar .containerwb .ulwb li {
        flex: 0 0 auto !important;
      }
      .Page-sidebar .containerwb .textinfo,
      .Page-sidebar .containerwb .username,
      .Page-sidebar .containerwb .Button-label,
      .Page-sidebar .containerwb .Button-labelText {
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
        line-height: 1.4 !important;
      }
      .Page-sidebar .containerwb .logwbox {
        position: absolute !important;
        top: 4px !important;
        right: 4px !important;
      }
    `;
    document.head.appendChild(s);
    console.log(TAG, '样式已成功注入 <style id="diy-js-style">');
  }

  function checkDom() {
    const c = document.querySelector('.containerwb');
    const b = document.querySelector('.containerwb .backgrwb');
    console.log(TAG, 'DOM 检查:', {
      找到containerwb: !!c,
      找到backgrwb: !!b,
      当前页面路径: location.pathname + location.search
    });

    if (c && b) {
      const cs = getComputedStyle(b);
      console.log(TAG, 'backgrwb 当前计算样式:', {
        display: cs.display,
        flexWrap: cs.flexWrap,
        width: cs.width,
        height: cs.height,
        overflow: cs.overflow
      });
    }
  }

  injectStyle();
  checkDom();

  // SPA 路由或组件异步渲染时持续观察
  let timer = null;
  const observer = new MutationObserver(function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      checkDom();
    }, 300);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener('load', function () {
    console.log(TAG, 'window load 完成');
    checkDom();
  });

  setTimeout(function () {
    console.log(TAG, '3秒后最终检查');
    checkDom();
  }, 3000);
})();
