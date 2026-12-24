# Seohyeon Park 홈페이지

GitHub Pages로 운영하는 개인 홈페이지입니다. 내용은 `_config.yml`, `index.md`, `_data` 폴더에 있고 나머지는 디자인이라 건드리지 않아도 됩니다.

## 처음 올리기 (한 번만)

1. [github.com](https://github.com)에 로그인하고 오른쪽 위 **+** → **New repository**를 누릅니다. 계정이 없으면 먼저 가입하고 이메일 인증까지 마칩니다. 아이디가 그대로 사이트 주소가 됩니다.
2. Repository name에 `내아이디.github.io`를 적습니다. 아이디에 대문자가 있어도 여기서는 소문자로 씁니다. **Public**을 고르고, **Add README**는 끈 채로 **Create repository**를 누릅니다.
3. 새 저장소 화면에서 **uploading an existing file**을 누르고, 압축을 푼 폴더를 열어 **그 안의 파일과 폴더를 전부** 끌어다 놓습니다. **Commit changes**를 누릅니다.
4. **Settings → Pages**로 가서 Source는 **Deploy from a branch**, Branch는 **main**과 **/ (root)** 로 두고 **Save**를 누릅니다.
5. 몇 분 뒤 `https://내아이디.github.io`에 접속합니다. 처음에는 10분까지 걸릴 수 있습니다.

저장소 첫 화면에 `_config.yml`이 바로 보여야 합니다. `seohyeon-homepage` 폴더가 보인다면 폴더째로 올라간 것이니 안의 파일을 다시 올려 주세요.

## 내용 고치기

GitHub에서 파일을 열고 연필 아이콘을 누르면 바로 고칠 수 있습니다. **Commit changes**를 누르면 몇 분 안에 사이트에 반영됩니다.

| 바꾸고 싶은 것 | 고칠 파일 |
|---|---|
| 왼쪽 프로필(직함, 소속, 이메일, 링크, CV)과 메뉴 | `_config.yml` |
| 첫 화면 소개글과 Research Interests | `index.md` |
| 소식 | `_data/news.yml` |
| 논문 | `_data/publications.yml` |
| 발표 | `_data/talks.yml` |
| 강의 | `_data/teaching.yml` |
| 수상 | `_data/awards.yml` |
| 사진 | `assets/img/profile.jpg` 자리에 같은 이름으로 올리기 |
| CV(왼쪽 링크와 CV 페이지) | 구글 드라이브에서 같은 파일에 새 버전을 올리면 저절로 바뀜. 드라이브 대신 여기에 두려면 `files/cv.pdf`로 올린 뒤 `_config.yml`의 CV 주소를 `/files/cv.pdf`로 |
| 색, 글꼴, 사진 틀의 길이 | `assets/css/site.css`의 맨 위 묶음 |

각 파일 맨 위에 쓰는 법이 적혀 있습니다. 새 항목은 이미 있는 항목을 통째로 복사해서 고치는 것이 가장 쉽습니다.

### 논문이 출판되었을 때

`_data/publications.yml`에서 그 논문을 `published` 묶음으로 옮기고 저널 정보를 채웁니다.

```yaml
- title: "Generalized functional linear mean residual life model with right-censored data"
  authors: Park S, Lee M, Liu M*
  year: 2027
  journal: Biometrics
  detail: 83(1), 1–12
  status: published
  doi: 10.0000/example
```

### 지켜야 할 것 세 가지

- 들여쓰기는 탭이 아니라 스페이스로, 바로 위 항목과 줄을 맞춥니다.
- 콜론(`:`)이 들어가거나 `*`, `[`로 시작하는 글은 큰따옴표로 감쌉니다.
- 저장소는 누구나 볼 수 있습니다. 심사 중인 원고처럼 공개하면 안 되는 파일은 올리지 않습니다.

## 새 페이지 만들기

**글로 쓰는 페이지**: 예를 들어 `software.md`를 만들고 아래처럼 씁니다.

```
---
layout: page
title: Software
permalink: /software/
---

여기에 내용을 씁니다. **굵게**, [링크](https://example.com), 목록 모두 됩니다.
```

**목록 페이지**: Awards처럼 연도별 목록이 필요하면 `_data/awards.yml`을 복사해 `_data/service.yml`을 만들고, `awards.md`를 복사해 `service.md`를 만든 뒤 `list: service`로 바꿉니다.

두 경우 모두 `_config.yml`의 `menu`에 두 줄을 더하면 메뉴에 나타납니다.

```yaml
  - name: Software
    url: /software/
```

## 사이트가 안 바뀔 때

- 저장소의 **Actions** 탭을 봅니다. 빨간 X가 있으면 눌러서 어느 파일의 몇 번째 줄인지 확인하세요. 대부분 따옴표나 들여쓰기 문제입니다. 고치기 전까지는 마지막으로 성공한 사이트가 그대로 보입니다.
- 초록 체크인데 그대로라면 브라우저에서 새로고침을 한 번 더 합니다.
- 잘못 고쳤다면 파일 오른쪽 위 **History**에서 예전 내용을 찾아 되돌릴 수 있습니다.
