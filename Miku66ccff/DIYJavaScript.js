(function () {
  const s = document.createElement('style');
  s.textContent = `
    .containerwb {
      overflow: visible !important;
      max-height: none !important;
      height: auto !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
    }
    .containerwb * {
      max-width: 100% !important;
      box-sizing: border-box !important;
      height: auto !important;
    }
    .containerwb .backgrwb {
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
    .containerwb .backgrwb > div {
      flex: 1 1 140px !important;
      min-width: 0 !important;
    }
    .containerwb .avatarwb,
    .containerwb .AvatarEditor {
      display: flex !important;
      justify-content: center !important;
    }
    .containerwb .Avatar {
      width: 64px !important;
      height: 64px !important;
      object-fit: cover !important;
    }
    .containerwb .contentwb {
      flex: 1 1 140px !important;
      min-width: 0 !important;
      width: auto !important;
      height: auto !important;
      overflow: visible !important;
    }
    .containerwb .circletop,
    .containerwb .iconbadge,
    .containerwb .ulwb {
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
    .containerwb .iconbadge li,
    .containerwb .circletop a,
    .containerwb .ulwb li {
      flex: 0 0 auto !important;
    }
    .containerwb .textinfo,
    .containerwb .username,
    .containerwb .Button-label,
    .containerwb .Button-labelText {
      white-space: normal !important;
      word-break: break-word !important;
      overflow-wrap: anywhere !important;
      line-height: 1.4 !important;
    }
    .containerwb .logwbox {
      position: absolute !important;
      top: 4px !important;
      right: 4px !important;
    }
  `;
  document.head.appendChild(s);
})();
