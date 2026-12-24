// 나눠 적은 이메일 주소를 합쳐 링크로 만듭니다. 고치지 않아도 되는 파일입니다.
for (const a of document.querySelectorAll("a[data-user]")) {
  const address = a.dataset.user + "@" + a.dataset.domain;
  a.href = "mailto:" + address;
  a.title = address;
}
