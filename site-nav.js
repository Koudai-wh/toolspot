(function(){
  var links=[["/","ToolSpot"],["/tools/","ツール一覧"],["/about","このサイトについて"]];
  var style=document.createElement("style");
  style.textContent=".global-site-nav{position:sticky;top:0;z-index:1000;background:#fff;border-bottom:1px solid #c8cdd2;color:#1a1a1c;font:500 14px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}.global-site-nav .inner{width:min(100% - 32px,1040px);margin:auto;display:flex;gap:6px;overflow-x:auto;white-space:nowrap;padding:8px 0}.global-site-nav a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:4px;color:inherit;text-decoration:none}.global-site-nav a:hover,.global-site-nav a[aria-current=page]{background:#eaf3fb;color:#064785;text-decoration:underline;text-underline-offset:3px}.global-site-nav a:focus-visible{outline:3px solid #f0c000;outline-offset:2px}";
  document.head.appendChild(style);
  var nav=document.createElement("nav");nav.className="global-site-nav";nav.setAttribute("aria-label","サイト内ページ");
  var inner=document.createElement("div");inner.className="inner";
  var path=location.pathname.replace(/\/+$/,"")||"/";
  links.forEach(function(item){var a=document.createElement("a");a.href=item[0];a.textContent=item[1];var target=item[0].replace(/\/$/,"");if(item[0]==="/"?path==="/":path.indexOf(target)===0)a.setAttribute("aria-current","page");inner.appendChild(a)});
  nav.appendChild(inner);document.body.insertBefore(nav,document.body.firstChild);
})();
