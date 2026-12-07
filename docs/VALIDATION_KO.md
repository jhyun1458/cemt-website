# 검증 결과

검증일: 2026-12-07.

## Greene Lab와 GitHub 배포 설정 확인

공식 원본의 첫 설정과 `gh-pages` 배포 흐름을 읽고, 이 파생본이 사용하는 GitHub Actions artifact 배포와 구분했습니다. 배포 파일에는 push/main 및 수동 실행, Ruby 3.4, 잠금 파일 기반 의존성 설치, GitHub Pages origin/base_path 반영, 빌드 결과 업로드, `github-pages` 환경, `pages: write`와 `id-token: write`, build/deploy 의존 관계가 포함됩니다.

**실제 사용자 GitHub 계정에서 저장소 생성·배포는 하지 않았습니다.** 계정의 Pages/Actions 정책과 실제 공개 URL은 첫 배포 후 확인해야 합니다. 배포가 이미 완료되었다는 의미는 아닙니다.

## Pages CMS 설정 검증

공식 Pages CMS 저장소의 `ConfigurationSchema`와 정규화 함수를 실행해 `.pages.yml`이 통과하는 것을 확인했습니다. 기준 커밋은 `01025b7397bc35c478f9149168cd26dbccf87530`, Zod는 `4.6.7`입니다. 실행용 경로를 연결했고, 호스팅 전용 확장 플러그인은 빈 목록으로 두었습니다. 이 설정은 공식 기본 필드만 사용합니다.

7개 편집 메뉴의 경로·필드명과 실제 데이터 40개 레코드를 대조했습니다. 구성원/뉴스는 Markdown front matter, 나머지는 YAML 단일 파일이며 반복 항목에는 `list: true`를 사용합니다. 이미지 input/output, 숫자·boolean·select·날짜 필드를 검토했습니다. 저장 시 설정되지 않은 키를 보존하는 merge 옵션을 넣었습니다.

**실제 Pages CMS 계정 로그인·GitHub App 설치·브라우저에서의 Save는 수행하지 않았습니다.** 최초 연결 후 기존 항목 하나를 열어 값이 보이는지, Save 후 GitHub Actions가 동작하는지 안내서대로 확인하세요.

## 실제 Jekyll 빌드와 콘텐츠 검사

- Ruby 3.4.13 / 실제 Jekyll 4.4.1로 전체 소스를 생성했습니다.
- 루트 주소 `baseurl: ""`와 프로젝트 주소 `baseurl: "/cemt-website"` 두 경우에서 각각 HTML 32개를 생성했습니다.
- 두 경우 모두 내부 링크·이미지 경로·title·h1 검사를 통과했습니다. 페이지 내 앵커와 중복 ID도 검사했습니다.
- 인물 18명, 논문 10건, 특허 3건, 뉴스 5건과 CMS 필드를 대조했습니다.
- 공개하지 않은 연구 작성 틀과 원본 템플릿의 예제 인물이 결과 HTML에 없는 것을 확인했습니다.
- 별도 시험 복사본에서 신규 구성원·뉴스, 공개 끄기, 빈 뉴스 날짜, 이미지 칸 및 본문 이미지의 프로젝트 경로를 검사했습니다. 시험 데이터는 전달 소스에 포함하지 않았습니다.

로컬 검사는 Windows용 서버 자동 새로고침 확장 대신 Jekyll의 `Site#process`를 직접 실행했습니다. 빌드에 쓰는 실제 Jekyll·Liquid·Sass 및 설정된 플러그인은 실행했지만 **Ubuntu에서 `bundle install`로 잠금 파일 전체를 설치하는 GitHub Actions 환경을 그대로 재현한 검사는 아닙니다.** 원본 Gemfile과 Gemfile.lock은 유지했습니다. 첫 GitHub 실행의 초록색 build/deploy 결과로 최종 배포 환경을 확인하세요.

## 화면·동작 확인

로컬 브라우저에서 첫 화면을 확인했습니다. 390px 모바일 화면에서 가로 넘침이 없는지, 메뉴를 열어 모든 링크를 볼 수 있는지 확인했습니다. Publications에서 `Orchestrating` 검색은 1건, 존재하지 않는 검색어는 0건으로 표시되었습니다. 원 사이트의 남색·파란색을 반영하고 모바일 머리말 정렬을 보완한 뒤 최종 PC 화면도 다시 확인했습니다.

외부 Scholar, KERI 보도자료, DOI 등 외부 사이트의 지속적인 가용성이나 모든 브라우저/기기 조합을 보장하는 검사는 아닙니다. 원 사이트의 이미지 원본은 이번 ZIP에 포함하지 못했습니다.
