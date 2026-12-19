(function () {
  const s = document.createElement('style');
  s.textContent = `
    .containerwb {
      overflow: visible !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      height: auto !important;
    }
    .containerwb * {
      max-width: 100% !important;
      box-sizing: border-box !important;
      overflow: visible !important;
    }
    .containerwb .backgrwb,
    .containerwb .contentwb,
    .containerwb .ulwb {
      width: 100% !important;
      height: auto !important;
      overflow: visible !important;
    }
    .containerwb .circletop {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 4px;
      justify-content: center;
    }
    .containerwb .circletop a {
      flex: 0 0 auto;
    }
    .containerwb .iconbadge {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 4px;
      justify-content: center;
      height: auto !important;
      overflow: visible !important;
    }
    .containerwb .iconbadge li {
      flex: 0 0 auto;
    }
    .containerwb .textinfo,
    .containerwb .username,
    .containerwb .Button-label,
    .containerwb .Button-labelText {
      white-space: normal !important;
      word-break: break-word !important;
      overflow-wrap: anywhere !important;
    }
    .containerwb .avatarwb img,
    .containerwb .Avatar {
      max-width: 100% !important;
      height: auto !important;
    }
    .containerwb .ulwb {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px 12px;
      list-style: none !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    .containerwb .ulwb li {
      flex: 0 1 auto;
    }
  `;
  document.head.appendChild(s);
})();
