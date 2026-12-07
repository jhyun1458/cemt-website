# CEMT 홈페이지 만들기와 수정하기

이 소스는 기존 CEMT Google Sites의 공개 내용을 옮긴 **Greene Lab Website Template 기반 홈페이지**입니다. 처음 한 번 GitHub에 올리고 연결하면, 이후에는 **Pages CMS에서 글·사진을 수정하고 저장**하면 됩니다.

**이 안내는 함께 제공된 CEMT 소스 전용입니다.** 공식 Greene Lab 원본의 `first-time-setup` 절차와 섞지 마세요. 이 패키지에는 이미 CEMT 내용과 별도의 GitHub Actions 배포 설정이 들어 있습니다.

## 1. 무엇이 어떤 역할을 하나요?

| 이름 | 역할 | 평소에 할 일 |
|---|---|---|
| Greene Lab Website Template | 홈페이지의 바탕이 되는 공개 코드 | 이미 적용되어 있습니다. |
| GitHub 저장소 | 코드·글·사진을 보관하고 수정 이력을 기록 | 최초 업로드, 필요할 때 이전 버전 복구 |
| GitHub Actions | 저장된 내용을 홈페이지 파일로 만들기 | 실패할 때 실행 결과 확인 |
| GitHub Pages | 방문자가 보는 홈페이지를 인터넷에 공개 | 처음에 배포 방식 선택 |
| Pages CMS | 문서 편집기처럼 내용을 바꾸는 관리 화면 | 글·인물·논문·사진 추가와 수정 |

**편집 → CMS의 Save → GitHub 저장 → 자동 빌드 → 홈페이지 반영** 순서입니다. Save 직후의 GitHub 저장과 실제 홈페이지 반영은 서로 다른 단계입니다. Actions가 성공한 뒤 새로고침하세요. CMS가 직접 호스팅하는 구조는 아닙니다. [Pages CMS 공식 설명](https://pagescms.org/docs/how-it-works/)

## 2. 먼저 압축을 풀어 주세요

`cemt-website-source.zip`을 내려받아 압축을 풉니다. 안에 있는 `cemt-website` 폴더가 실제 홈페이지 소스입니다.

폴더 안에는 다음 항목이 바로 보여야 합니다.

```text
cemt-website/
  .github/workflows/deploy.yml
  .pages.yml
  _config.yaml
  Gemfile
  Gemfile.lock
  index.md
  _data/
  _members/
  _news/
  _layouts/
  _includes/
  _styles/
  images/
  docs/
```

ZIP 파일 자체를 GitHub에 올리는 방식은 작동하지 않습니다. **압축을 푼 내용물**이 저장소의 맨 위에 있어야 합니다. 저장소 안에 `cemt-website/cemt-website/index.md`처럼 폴더가 한 겹 더 들어가지 않도록 확인하세요.

## 3. GitHub에 처음 올리기 — GitHub Desktop 권장

명령어 없이 전체 폴더와 점으로 시작하는 설정 파일을 함께 올리기 쉬운 방법입니다.

1. [GitHub](https://github.com/) 계정을 준비합니다. 연구실이 함께 운영한다면 소유 계정 또는 조직을 미리 정합니다.
2. [GitHub Desktop](https://desktop.github.com/)을 설치하고 GitHub 계정으로 로그인합니다.
3. Desktop에서 **File → New repository**를 선택합니다.
4. 이름은 `cemt-website`로 입력합니다. Local path는 파일을 보관할 위치입니다. Git ignore와 License는 추가하지 않아도 됩니다. 이 패키지에 이미 포함되어 있습니다.
5. **Create repository**를 누릅니다. **Repository → Show in Explorer**로 만들어진 폴더를 엽니다.
6. 압축을 푼 `cemt-website` 폴더의 **안쪽 내용 전체**를 방금 만든 폴더 안으로 복사합니다. Desktop이 만든 `.git` 폴더는 그대로 둡니다.
7. Desktop의 현재 브랜치가 `main`인지 확인합니다. 다른 이름이면 업로드 전에 **Branch → Rename**에서 `main`으로 바꿉니다. 이 패키지는 `main` 저장을 배포합니다.
8. 변경 파일 목록에 `.pages.yml`과 `.github/workflows/deploy.yml`이 포함되어 있는지 확인합니다.
9. Summary에 `Create CEMT website`를 적고 **Commit to main**을 누릅니다.
10. **Publish repository**를 누릅니다. 공개 홈페이지용으로 **Keep this code private를 해제**하고 소유 계정/조직을 확인한 뒤 게시합니다. 이미 게시한 저장소라면 **Push origin**입니다.
11. GitHub 웹에서 저장소를 열고 맨 위에 `index.md`, `_config.yaml`, `.pages.yml`, `.github`가 보이는지 확인합니다.

Public 저장소는 소스와 수정 이력도 공개됩니다. 공개된 연구실 소개 자료를 넣는 용도로 사용하세요. 새로 등록하는 항목의 “공개”를 끄면 **홈페이지에는 숨겨지지만 GitHub 파일에는 남습니다.**

### 설치 없이 GitHub 웹에서 업로드하는 방법

1. GitHub에서 **New repository**를 만들고 이름을 `cemt-website`, 공개 범위를 **Public**으로 선택합니다. README를 초기 생성하면 다음 업로드 화면을 찾기 쉽습니다.
2. 저장소의 **Add file → Upload files**에서 압축을 푼 내용물을 올립니다.
3. 한 번에 최대 100개 파일이므로 폴더별로 나누어 업로드하고, 각 업로드를 저장합니다. `.github`는 나머지 파일을 모두 올린 뒤 마지막에 넣으면 중간 빌드 실패를 줄일 수 있습니다.
4. 점으로 시작하는 `.pages.yml`, `.github`, `.gitignore`가 빠졌는지 확인합니다. 필요하면 Windows 탐색기의 **보기 → 표시 → 숨긴 항목**을 켭니다.
5. 파일이 안 올라갔다면 **Add file → Create new file**에서 `.pages.yml` 또는 `.github/workflows/deploy.yml`을 정확히 입력하고, 제공 파일의 내용을 그대로 붙여 넣습니다.

브라우저 업로드 제한은 GitHub 공식 문서에서 확인할 수 있습니다. [파일 업로드 안내](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

## 4. 홈페이지 공개하기 — 딱 한 번 설정

1. GitHub 저장소에서 **Settings → Pages**를 엽니다.
2. **Build and deployment → Source**를 **GitHub Actions**로 선택합니다. `Deploy from a branch`나 `gh-pages`를 선택하는 방식이 아닙니다.
3. **Actions** 탭으로 이동합니다. 사용 허용 화면이 나온다면 워크플로를 활성화합니다.
4. 왼쪽의 **Deploy CEMT website**를 선택하고 **Run workflow → main → Run workflow**를 누릅니다. 이미 자동 실행 중이라면 완료를 기다립니다.
5. 실행 결과의 **build**와 **deploy**가 모두 초록색인지 확인합니다.
6. **Settings → Pages → Visit site** 또는 배포 결과에 표시되는 주소로 접속합니다.

주소는 보통 `https://GitHub아이디.github.io/cemt-website/`입니다. 이것은 형식 설명이며 실제 생성된 주소는 GitHub 화면에서 확인하세요. 저장소 이름을 `GitHub아이디.github.io`로 정한 경우에는 뒤의 `/cemt-website/`가 붙지 않습니다.

처음 업로드 시 Pages 설정을 하기 전에 시작된 실행은 실패할 수 있습니다. 위 설정을 마친 뒤 다시 실행하면 됩니다. `_config.yaml`에 계정명이나 저장소명을 직접 입력할 필요는 없습니다. 배포 과정이 GitHub Pages에서 실제 주소를 받아 적용합니다.

별도의 개인 액세스 토큰이나 비밀 키를 넣을 필요도 없습니다. 제공된 배포 파일이 GitHub의 기본 토큰과 Pages 권한을 사용합니다. 조직의 Actions 또는 배포 정책이 제한되어 있다면 관리자 설정이 필요할 수 있습니다. [GitHub 공식 Actions 배포 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

### Greene Lab 공식 설명과 왜 다른가요?

공식 원본은 템플릿으로 저장소를 만든 다음 `first-time-setup`을 실행하고 `gh-pages` 브랜치로 공개하는 절차를 안내합니다. 이 패키지는 **원본의 Jekyll 구성·스타일·컴포넌트를 가져와 CEMT에 맞게 수정하고, 배포를 Actions 한 개로 단순화한 파생본**입니다. 원본의 초기화·자동 논문 수집·미리보기 워크플로는 포함하지 않았습니다. 그러므로 이 ZIP에 원본 워크플로들을 추가하거나 원본 초기화 작업을 실행하지 마세요. [Greene Lab 공식 초기 설정](https://greene-lab.gitbook.io/lab-website-template-docs/getting-started/set-up-your-site)

## 5. Pages CMS 연결하기

1. [Pages CMS 관리 화면](https://app.pagescms.org/)을 엽니다.
2. **GitHub로 로그인**합니다. 방금 만든 저장소에 쓰기 권한이 있는 계정이어야 합니다.
3. 안내에 따라 **Pages CMS GitHub App**을 설치합니다. 저장소를 소유한 개인 계정 또는 조직을 선택합니다.
4. 저장소 접근 범위를 선택할 수 있다면 **Only select repositories**에서 `cemt-website`만 지정합니다. 조직이라면 소유자 승인이나 SSO 확인이 필요할 수 있습니다.
5. CMS로 돌아와 `cemt-website` 저장소를 열고 **main 브랜치**를 선택합니다.
6. 저장소 맨 위의 `.pages.yml`을 자동으로 읽습니다. 설정을 처음부터 작성하거나 생성형 자동 설정을 다시 실행할 필요가 없습니다.
7. 왼쪽에 **기본 정보 · 첫 화면 · 연락처 / PI · 구성원 · Alumni / 연구 소개 · 작성 틀 / 논문 / 특허 / Media & News / Gallery**가 보이면 연결되었습니다.
8. **기본 정보**에서 소개 문장 끝에 테스트용 문장을 잠깐 추가하고 **Save**합니다. GitHub **Actions**의 새 실행이 성공한 뒤 홈페이지에서 변경을 확인합니다. 테스트 문장은 다시 지우고 저장하세요.

설정이 없다는 화면이면 **Configuration**에서 새 내용을 만들기 전에 GitHub의 `main` 맨 위에 `.pages.yml`이 있는지 확인하세요. 이 파일은 작은 점으로 시작하며 이름이 `.pages.yaml`이 아닙니다. [Pages CMS 공식 시작 방법](https://pagescms.org/docs/quick-start/) · [설정 파일 설명](https://pagescms.org/docs/configuration/)

## 6. 평소에는 여기만 수정하세요

| 바꾸려는 내용 | Pages CMS 메뉴 | 어떻게 바꾸나요? |
|---|---|---|
| 팀명·소개·첫 화면 제목 | 기본 정보 · 첫 화면 · 연락처 | 해당 칸 수정 후 Save |
| 첫 화면 그림 | 같은 메뉴의 대표 이미지 | 업로드 또는 기존 Media 파일 선택 |
| PI·연구원·학생 추가 | PI · 구성원 · Alumni | 새 항목 → 이름·영문 이름·구분·소속·직책 → 공개 켜기 → Save |
| 졸업생 이동 | 같은 구성원 항목 | 구분을 Alumni로 변경하고 직책/기간 수정 |
| 연구 소개 작성 | 연구 소개 · 작성 틀 | 작성용 항목을 채우고 제목의 `[작성용]` 삭제 → 공개 켜기 |
| 논문 추가·수정 | 논문 | 목록의 항목 추가/펼치기 → 제목·저자·학술지·연도·상태 → 공개 켜기 |
| 특허 추가·수정 | 특허 | 번호·날짜·상태를 구분하여 입력 |
| 소식 추가 | Media & News | 새 항목 → 제목·요약·본문·원문 URL → 공개 켜기 |
| 활동 사진 추가 | Gallery | 목록에 추가 → 사진·제목·설명 → 공개 켜기 |
| 대표 연락처·주소 | 기본 정보 · 첫 화면 · 연락처 | 확인된 정보만 입력하면 해당 칸이 표시됨 |

구성원과 뉴스는 **한 항목이 한 파일**인 목록입니다. 논문·특허·연구 소개·갤러리는 **한 파일 안의 여러 항목**이므로 그 편집 화면 안에서 추가합니다. 설정 파일 자체를 삭제하거나 새로 만들 필요는 없습니다.

### 구성원 한 명 추가하기

1. **PI · 구성원 · Alumni → New entry**를 누릅니다.
2. 한글·영문 이름을 넣습니다. 영문 이름은 새 파일 이름의 바탕이 됩니다.
3. 구분에서 PI, 현재 구성원, Alumni 중 하나를 선택합니다.
4. 직책과 재직 기간, 소속 센터, 이메일을 입력합니다. Google Scholar는 전체 URL을 붙여 넣습니다.
5. 사진을 업로드하거나 비워 둡니다. 사진이 없으면 영문 이름의 첫 글자로 표시합니다.
6. 표시 순서는 숫자가 작을수록 위입니다. 상세 소개는 서식 편집기로 작성합니다.
7. **공개**를 켜고 Save합니다. 같은 영문 이름이 이미 있으면 파일 이름을 서로 다르게 정합니다.

### 논문 한 편 추가하기

1. **논문**에서 목록에 항목을 추가합니다.
2. 제목과 저자를 실제 논문대로 입력합니다. 공동 제1저자 표시 `†`, 교신저자 표시 `*`도 필요에 따라 그대로 넣습니다.
3. 학술지·권·페이지/논문번호와 연도를 입력합니다.
4. 게재 상태를 선택합니다. **게재 완료**만 Journal articles에 표시됩니다. 심사/수정 중, 게재 승인, Preprint는 In progress로 분리됩니다.
5. 확인된 DOI가 있다면 `https://doi.org/...` 전체 주소를 링크 칸에 넣습니다. 확인 전에는 비워 둡니다.
6. 공개를 켜고 Save합니다. 이 패키지는 DOI를 자동 수집하지 않으므로 CMS에서 편집한 서지정보가 자동 수집 작업으로 덮어써지지 않습니다.

홈의 최근 논문은 공개된 게재 완료 항목 중 목록의 앞 3개를 보여 줍니다. 새 논문을 맨 위에 표시하려면 CMS 목록에서 해당 항목을 위로 옮긴 뒤 저장하세요. Publications는 연도를 내림차순으로 묶고 같은 연도 안에서는 목록 순서를 유지합니다.

### 사진 올리기

각 항목의 이미지 칸 또는 **Media**에서 JPG·PNG·WebP 등 웹용 이미지를 업로드합니다. 저장 위치는 `images/uploads`, 내용에 기록되는 경로는 `/images/uploads/파일명`입니다. 경로 앞에 저장소 이름을 직접 붙이지 마세요. 사이트가 배포 주소에 맞게 처리합니다. 본문 편집기에서 넣는 이미지도 같은 폴더를 사용합니다. [Pages CMS 이미지 경로 설명](https://pagescms.org/docs/configuration/media/)

파일 이름은 `jaeik-hyun.jpg`, `lab-meeting-2026.jpg`처럼 구별하기 쉽게 정하면 관리가 편합니다. 이미 사용 중인 사진을 삭제하면 다른 페이지에서도 사라질 수 있으므로 먼저 연결된 이미지 칸을 바꾸세요.

### 새 글이 보이지 않을 때

Save했는지, 공개가 켜졌는지, CMS에서 main을 편집했는지, GitHub Actions의 최신 실행이 성공했는지를 차례로 확인합니다. 마지막으로 홈페이지에서 강력 새로고침(Ctrl+F5)을 해 보세요.

## 7. 공개 전에 채울 부분

- **인물·논문·뉴스 이미지:** 기존 Google Sites의 이미지 파일은 이번 소스 ZIP에 포함되지 않았습니다. 원본 사진·그림을 CMS의 해당 이미지 칸에 업로드하세요. 임시 Google 이미지 주소를 그대로 연결해 두지 않았습니다.
- **연구 소개:** 원 사이트의 Research 본문은 비어 있었습니다. 논문 제목에서 착안한 작성 틀 3개를 공개 꺼짐 상태로 준비했습니다. 연구진이 문장을 확인한 다음 공개하세요.
- **연락처:** 원 사이트 Contact 본문은 비어 있었습니다. 대표 이메일·전화·주소를 확인하여 입력하세요. 현재는 PI별로 원 사이트에 공개된 이메일을 안내합니다.
- **Alumni·Gallery:** 원 사이트에 항목이 없어 새 사실을 만들지 않았습니다. 빈 상태 안내 문구와 편집 기능을 준비했습니다.
- **2027년 논문:** 원문에 있던 연도와 `In revision`을 유지했습니다. 게재 확정으로 처리하지 않았고, 생략된 저자 명단도 추측하지 않았습니다.
- **DOI와 뉴스 날짜:** 원 페이지에 확인 가능한 값이 없어 빈칸으로 두었습니다. 실제 정보를 확인한 뒤 추가하세요.

첫 화면의 탄소 격자 모티프와 작은 심벌은 홈페이지 디자인용 도형입니다. 실험 이미지나 KERI 공식 로고를 뜻하지 않습니다. 기관 공식 로고를 사용할 경우 승인된 파일로 교체하세요.

## 8. 문제 해결과 되돌리기

| 증상 | 확인할 부분 |
|---|---|
| Actions에 배포 작업이 없음 | `.github/workflows/deploy.yml` 누락, 폴더가 한 겹 더 들어간 경우, main 브랜치 여부 |
| Pages 설정을 찾을 수 없음 | 저장소 소유/관리 권한, 조직 정책, 공개 범위 |
| `Get Pages site failed` 또는 404 | Settings → Pages → Source가 GitHub Actions인지 확인 후 Run workflow |
| 첫 화면은 되는데 메뉴·사진이 깨짐 | 주소를 수동 수정했는지 확인. 제공 배포 파일과 `relative_url` 처리를 유지 |
| CMS에 저장소가 안 보임 | Pages CMS GitHub App에 해당 저장소 접근 권한을 주었는지 확인 |
| CMS가 설정 오류를 표시함 | `.pages.yml`의 이름·위치·내용 확인. 제공본으로 복구 |
| CMS에서 저장이 거부됨 | 쓰기 권한, main 브랜치 보호 규칙, 조직의 앱 승인 여부 |
| Build가 빨간색 | Actions → 실패한 실행 → Build Jekyll site에서 첫 오류 확인 |
| 날짜를 모르는 뉴스 | 발표일을 비워도 됩니다. 날짜 필드 이름은 `published_date`로 준비되어 있습니다. |

**문장 한두 개 실수:** CMS에서 바로 고쳐 다시 Save하면 됩니다.

**여러 항목을 잘못 바꾼 경우:** GitHub Desktop에서 **Fetch origin → Pull origin**으로 최신 변경을 받습니다. History에서 되돌릴 변경을 선택하고 **Revert changes in commit**을 실행한 뒤 Push origin합니다. 뒤에 다른 사람의 수정이 있다면 파일을 비교하고 필요한 부분만 되돌리는 편이 좋습니다. 복구 변경도 새로운 기록으로 남으며 다시 배포됩니다.

논문·특허처럼 같은 파일을 여러 사람이 동시에 편집하면 충돌이 생길 수 있습니다. CMS가 양쪽 내용을 보여주면 필요한 값을 선택한 뒤 저장하세요. 함께 운영할 때는 저장 전에 최신 내용을 확인하세요.

### 기존 Google Sites에서 전환하기

새 GitHub Pages 주소의 메뉴, 연구자 이메일, 논문·특허 표기, 모바일 화면을 확인한 뒤 기존 Google Sites 첫 화면에 새 주소 안내를 붙이는 방법이 간단합니다. 이전 주소가 새 사이트로 자동 이동하는 설정은 이 패키지에 포함되어 있지 않습니다. 새 사이트가 정상 동작하는 것을 확인하고 기존 사이트의 유지 여부를 결정하세요.

## 9. 개발 담당자를 위한 참고

실제 편집 데이터는 `_data/*.yml`, `_members/*.md`, `_news/*.md`에 있습니다. 레이아웃은 `_layouts`, 공통 요소는 `_includes`, 추가 스타일은 `_styles/zz-cemt.scss`입니다. `_config.yaml`은 빌드 설정이며 일반 콘텐츠 편집 화면에 노출하지 않았습니다.

Ruby 3.4와 Bundler가 설치된 Linux/macOS 개발 환경에서는 저장소 폴더에서 다음 명령으로 확인할 수 있습니다.

```sh
bundle install
bundle exec jekyll serve --config _config.yaml
```

Windows는 RubyInstaller의 개발 도구 및 시간대 패키지가 추가로 필요할 수 있습니다. 일상적인 수정에는 Ruby 설치가 필요 없으며 GitHub Actions가 빌드를 담당합니다.

사용자 사이트와 프로젝트 사이트 모두 배포 과정에서 실제 origin/base_path를 받습니다. 본문의 업로드 이미지 경로는 `_plugins/cms_media.rb`가 보정합니다. 배포 전에 `scripts/check_build.rb`로 생성된 HTML의 로컬 링크·제목·본문 제목을 확인합니다.

공식 원본 버전, 이관 내역과 검증 범위는 [MIGRATION_KO.md](MIGRATION_KO.md)와 [VALIDATION_KO.md](VALIDATION_KO.md)를 참고하세요. 템플릿 라이선스는 `LICENSE.md`에 보존했습니다.
