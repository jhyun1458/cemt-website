# 이관 내역과 출처

확인일: 2026-12-07 (Asia/Seoul). 원 사이트에 공개된 정보를 보존한 것이며 각 인물의 현재 재직 상태, 논문의 출판 여부, 특허 법적 상태를 별도의 기관 데이터베이스로 재검증한 것은 아닙니다.

## 공개 콘텐츠

| 원 사이트 | 옮긴 내용 | 새 위치 |
|---|---|---|
| [Home](https://sites.google.com/view/cemteam/home) | CEMT 팀명, 영문 전체 이름, KERI 소속 | 홈, 공통 머리말·꼬리말 |
| [전지소재공정연구센터](https://sites.google.com/view/cemteam/pi/전지소재공정연구센터) | 양선혜·김익준·남기훈·현재익 4명, 직책, 소속, UST 직위, 연구분야, 공개 이메일, Scholar 링크 | PI 및 개인 페이지 |
| [나노융합연구센터](https://sites.google.com/view/cemteam/pi/나노융합연구센터) | 정승열·이건웅·최명우 3명 및 공개 소개 | PI 및 개인 페이지 |
| [Current member](https://sites.google.com/view/cemteam/people/current-member) | 연구원 3명, 박사과정 5명, 석사과정 3명. 원문의 기간·공동지도 표기·학위 설명·이메일 | People 및 개인 페이지 |
| [Journal](https://sites.google.com/view/cemteam/publications/journal) | 2026년 논문 9건, 2027년 표기의 In revision 1건, 저자·학술지·권/페이지·표지 선정 문구 | Publications |
| [Patents](https://sites.google.com/view/cemteam/publications/patents) | 출원 3건, 제목·번호·출원일 | Publications → Patents |
| [Media & News](https://sites.google.com/view/cemteam/media-news) | 뉴스 5건, 제목·설명·KERI 원문 링크 | News 및 개별 소식 페이지 |

이름 사이의 불필요한 띄어쓰기, 문단 조각 때문에 갈라진 이메일·연도는 이어 붙였습니다. 의미나 저자 순서를 추가하지 않았습니다. Google 경유 링크는 원래 연결되는 KERI 주소로 정리했습니다. 일반 구성원의 과정·기간·공동지도 정보는 직책 칸에 유지했습니다.

## 새로 만든 부분과 빈칸

원 사이트의 Research, Alumni, Gallery, Contact에는 메뉴 제목 외 본문이 없었습니다. Research에는 PI 소개에 공통으로 기재된 “리튬이차전지”를 사용하고, 상세 연구 주제 작성 틀 3개를 공개 꺼짐 상태로 추가했습니다. 틀의 제목은 공개 논문 제목에서 착안했으며 확정된 팀 연구 프로그램으로 표시하지 않습니다.

홈의 한국어 소개 문장과 섹션 제목, 빈 상태 안내 문구는 이 홈페이지를 위해 작성한 편집 문구입니다. 새로운 성과·수치·수상·채용 주장은 넣지 않았습니다. 대표 이메일·전화·주소·지도, 확인되지 않은 DOI와 뉴스 날짜는 비웠습니다.

원 사이트의 `dddddd`, 빈 `profile` 본문, 연결 목적이 명확하지 않은 “지원” 버튼은 옮기지 않았습니다. 템플릿의 예제 인물·논문·사진·블로그 글도 포함하지 않았습니다.

원 사이트의 남색·파란색과 탄소 구조 배경을 참고해 색상과 탄소 격자 모티프를 구성했습니다. 원본 이미지 파일은 전달 폴더에 확보하지 못해 포함하지 않았습니다. 자동 요청이 거부되었으며 브라우저의 이미지 내보내기에서 받은 임시 파일도 최종 소스로 복사하지 못했습니다. 깨지기 쉬운 임시 이미지 URL을 사용하는 대신 CMS 업로드 칸을 비워 두었습니다. PI 사진 7장, 논문 이미지 9장, 뉴스 이미지 5장, 홈 배경 1개를 원본 파일로 다시 넣으면 됩니다. 원래 Current member 페이지에는 인물 이미지가 없었습니다.

## 원본 템플릿과의 관계

- 공식 저장소: https://github.com/greenelab/lab-website-template
- 확인한 원본 커밋: `ecabbbd9d4453a4e9d6ad7994afadbaff2c5227a`
- 라이선스: 원본 `LICENSE.md`의 BSD-3-Clause 고지 보존
- 원본 Jekyll Gemfile/잠금 파일, 스타일 묶음, 공통 컴포넌트, Ruby 필터를 직접 포함한 파생본입니다. 이름만 비슷하게 만든 별도 프레임워크가 아닙니다.
- CEMT용 레이아웃·머리말·메타 정보·스타일·검색·CMS 설정을 추가했습니다.
- `_plugins/misc.rb`는 `proofer: false`일 때 쓰지 않는 HTMLProofer를 미리 불러오지 않도록 바꿨습니다. 배포 시 내부 링크 검사는 `scripts/check_build.rb`가 수행합니다.
- `_plugins/cms_media.rb`는 CMS 본문에 삽입된 이미지의 프로젝트 경로를 보정합니다.
- 원본 워크플로 여러 개를 `.github/workflows/deploy.yml` 하나로 대체했습니다. 원본 first-time-setup, gh-pages 브랜치 배포, PR 미리보기, 일정 기반 DOI 수집은 이 파생본의 기능이 아닙니다.
- 논문은 `_data/publications.yml`에서 직접 편집합니다. Manubot 자동 수집에 쓰이는 `_data/citations.yaml`과 혼동하지 마세요.

## 공식 자료 확인

- [Greene Lab 초기 설정](https://greene-lab.gitbook.io/lab-website-template-docs/getting-started/set-up-your-site)
- [Greene Lab 주소 설정](https://greene-lab.gitbook.io/lab-website-template-docs/getting-started/set-up-your-url)
- [GitHub Actions로 Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Pages CMS 시작하기](https://pagescms.org/docs/quick-start/)
- [Pages CMS 설정 개요](https://pagescms.org/docs/configuration/)
- [CMS 컬렉션·단일 파일·배열 구조](https://pagescms.org/docs/configuration/content/)
- [CMS 이미지 경로](https://pagescms.org/docs/configuration/media/)
- [CMS 날짜 필드](https://pagescms.org/docs/configuration/fields/date/)
- [CMS 전체 설정 참조](https://pagescms.org/docs/reference/)
- [공식 CMS 스키마 소스](https://github.com/hunvreus/pagescms/blob/01025b7397bc35c478f9149168cd26dbccf87530/src/shared/configuration-schema.ts)
