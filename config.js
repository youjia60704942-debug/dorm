// 宿舍與租屋管理系統 v1 前端設定檔
// ⚠️ 部署完成後，請把下方 GAS_URL 與 TENANT_LIFF_ID 換成你新建立的網址與 LIFF ID
window.DORM_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/AKfycbzh6CEsifZCq-hSYfKlGDa6m2vXJlMywmHcKOvlSilnqLuu9XQF4kouaUEWkmaoNM8/exec',
  TENANT_LIFF_ID: '2013073535-hMfnXpY1',
  APP_NAME: '宿舍與租屋管理系統'
};

window.dormGet = async function (params) {
  const url = window.DORM_CONFIG.GAS_URL + '?' + new URLSearchParams(params).toString();
  const res = await fetch(url);
  return await res.json();
};

window.dormPost = async function (body) {
  const res = await fetch(window.DORM_CONFIG.GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body)
  });
  return await res.json();
};
