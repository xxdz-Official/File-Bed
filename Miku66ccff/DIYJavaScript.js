(function () {
  const TAG = '[DIY-JS]';
  console.log(TAG, '外部脚本已开始执行', new Date().toLocaleTimeString());

  function injectStyle() {
    if (document.getElementById('diy-js-style')) return;

    const s = document.createElement('style');
    s.id = 'diy-js-style';
    s.textContent = `
      /* 1. 彻底去掉外层滚动条和固定高度限制 */
      .Page-sidebar .item-welcomeBox,
      .Page-sidebar .containerwb,
      .Page-sidebar .containerwb .backgrwb {
        overflow: visible !important;
        max-height: none !important;
        height: auto !important;
        min-height: 0 !important;
      }

      .Page-sidebar .containerwb,
      .Page-sidebar .containerwb * {
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      /* 2. 强制横向 flex 换行，覆盖原主题的 column */
      .Page-sidebar .containerwb .backgrwb {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 8px 10px !important;
        width: 100% !important;
        height: auto !important;
        position: relative !important;
        padding: 8px 6px !important;
      }

      /* 3. 精准控制直接子块，绝对不要再给所有 > div 写 flex: 1 1 140px */
      .Page-sidebar .containerwb .backgrwb > div:not(.contentwb):not(.iconbadge):not(.ulwb) {
        flex: 0 0 auto !important;
        height: auto !important;
      }

      .Page-sidebar .containerwb .backgrwb > .contentwb:not(.ulwb) {
        flex: 1 1 120px !important;
        min-width: 0 !important;
        width: auto !important;
        height: auto !important;
      }

      .Page-sidebar .containerwb .backgrwb > .iconbadge,
      .Page-sidebar .containerwb .backgrwb > .ulwb {
        flex: 0 0 100% !important;
        width: 100% !important;
        height: auto !important;
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 4px 8px !important;
        list-style: none !important;
        padding: 0 !important;
        margin: 0 !important;
        overflow: visible !important;
      }

      .Page-sidebar .containerwb .circletop {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        gap: 4px 8px !important;
        justify-content: center !important;
        align-items: center !important;
        padding: 0 !important;
        margin: 0 !important;
      }

      .Page-sidebar .containerwb .iconbadge li,
      .Page-sidebar .containerwb .circletop a,
      .Page-sidebar .containerwb .ulwb li {
        flex: 0 0 auto !important;
        width: auto !important;
        height: auto !important;
      }

      /* 4. 头像固定 64x64 */
      .Page-sidebar .containerwb .avatarwb,
      .Page-sidebar .containerwb .AvatarEditor {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }

      .Page-sidebar .containerwb .Avatar {
        width: 64px !important;
        height: 64px !important;
        max-width: 64px !important;
        max-height: 64px !important;
        object-fit: cover !important;
      }

      /* 5. 文字不裁剪、允许换行，清掉固定宽度 */
      .Page-sidebar .containerwb .textinfo,
      .Page-sidebar .containerwb .username,
      .Page-sidebar .containerwb .Button-label,
      .Page-sidebar .containerwb .Button-labelText,
      .Page-sidebar .containerwb .ulwb li,
      .Page-sidebar .containerwb .ulwb label,
      .Page-sidebar .containerwb .ulwb strong {
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
        overflow: visible !important;
        width: auto !important;
        height: auto !important;
        line-height: 1.4 !important;
      }

      /* 6. 退出按钮固定在右上角 */
      .Page-sidebar .containerwb .logwbox {
        position: absolute !important;
        top: 6px !important;
        right: 6px !important;
      }
    `;
    document.head.appendChild(s);
    console.log(TAG, '样式已注入');
  }

  function checkDom() {
    const c = document.querySelector('.containerwb');
    const b = document.querySelector('.containerwb .backgrwb');
    if (!c || !b) {
      console.log(TAG, '未找到 containerwb/backgrwb');
      return;
    }
    const cb = getComputedStyle(b);
    const cc = getComputedStyle(c);
    console.log(TAG, '检查结果:', {
      backgrwb高度: cb.height,
      backgrwb方向: cb.flexDirection,
      backgrwb换行: cb.flexWrap,
      container高度: cc.height,
      container溢出Y: cc.overflowY,
      是否有滚动条: c.scrollHeight > c.clientHeight + 2
    });
  }

  injectStyle();
  checkDom();

  let timer = null;
  new MutationObserver(function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      injectStyle();
      checkDom();
    }, 300);
  }).observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener('load', checkDom);
  setTimeout(checkDom, 3000);
})();
