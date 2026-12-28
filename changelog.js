(function(){
  var VER = 'v30';
  var KEY = 'dbd_seen_ver';
  var html = [
    '<div id="dbdNoticeMask" style="position:fixed;inset:0;z-index:99999;background:rgba(15,15,18,.42);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;">',
    '  <div style="width:100%;max-width:360px;background:#fff;border-radius:20px;padding:22px 20px 18px;box-shadow:0 18px 48px rgba(0,0,0,.18);color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,sans-serif;max-height:82vh;overflow-y:auto;">',
    '    <div style="font-size:11px;letter-spacing:1.4px;color:#8e8e93;margin-bottom:4px;">DAY BY DAY · ' + VER.toUpperCase() + '</div>',
    '    <h2 style="margin:0 0 12px;font-size:18px;font-weight:700;">更新日志与使用须知</h2>',
    '    <div style="font-size:13px;line-height:1.7;color:#3a3a3c;background:#f5f5f7;border-radius:12px;padding:12px 14px;margin-bottom:12px;">',
    '      <b>本次更新</b><br>',
    '      · 新增更新日志与免责声明弹窗<br>',
    '      · 即将上线：日历图数据备份导出与盖章导入动效',
    '    </div>',
    '    <div style="font-size:12px;line-height:1.65;color:#636366;border:1px solid #e5e5ea;border-radius:12px;padding:11px 13px;margin-bottom:16px;">',
    '      <b>免责声明</b><br>',
    '      本应用为纯前端本地运行工具，所有聊天记录、角色设定与备份文件均保存在你的设备本地浏览器中。请定期导出备份，避免清理缓存造成数据丢失。AI 回复内容由你自行配置的第三方接口生成，与本应用开发者无关。',
    '    </div>',
    '    <button id="dbdNoticeClose" type="button" style="width:100%;padding:12px;border:0;border-radius:12px;background:#1d1d1f;color:#fff;font-size:14px;font-weight:600;cursor:pointer;">我知道了</button>',
    '  </div>',
    '</div>'
  ].join('\n');

  function showNotice(force){
    if(!force && localStorage.getItem(KEY) === VER) return;
    if(document.getElementById('dbdNoticeMask')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    var mask = wrap.firstElementChild;
    document.body.appendChild(mask);
    var btn = document.getElementById('dbdNoticeClose');
    if(btn){
      btn.addEventListener('click', function(){
        localStorage.setItem(KEY, VER);
        mask.remove();
      });
    }
  }

  window.dbdShowNotice = function(){ showNotice(true); };
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ showNotice(false); });
  }else{
    showNotice(false);
  }
})();
