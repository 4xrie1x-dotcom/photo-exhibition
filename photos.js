// 사진 목록 — 사진_업데이트.bat 이 자동으로 만듭니다.
// 각 줄의 "title"(제목), "place"(장소), "caption"(설명) 큰따옴표 안에 글을 적으세요. 비워 두면 표시되지 않습니다.
// "size" 는 그리드에서의 크기입니다:  "big" = 크게(강조)   "" = 보통   "small" = 작게(덜 눈에 띄게)
// "music" 은 확대했을 때 나올 노래입니다:  music 폴더에 노래 파일을 넣고 "music/파일이름.mp3" 처럼 적으세요.
//   중간부터 틀려면 뒤에 #t=초 를 붙이세요 (예: "music/stay.mp3#t=45" → 45초부터). 비워 두면 조용합니다.
//   애플 미리듣기 주소(https://audio-ssl.itunes.apple.com/...)도 됩니다 (30초).
//   "music/파일.mp3 | https://미리듣기주소" 처럼 | 로 이으면 파일이 있으면 파일을, 없으면(웹사이트) 미리듣기를 틉니다.  "song" 은 확대 화면에 작게 보이는 곡 이름입니다.
// "file" 은 사진넣기 폴더의 파일 이름이라 어떤 사진인지 알아보는 용도입니다. 나머지는 건드리지 마세요.
// 다시 실행해도 적어 둔 글과 크기는 그대로 유지됩니다.
window.PHOTOS_DATA = [
  {"file": "IMG_0003.DNG", "title": "서울시립대학교", "place": "서울특별시 동대문구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_043aa53292.jpg", "thumb": "images/thumb/p_043aa53292.jpg"},
  {"file": "IMG_7148.jpg", "title": "빌딩 외벽", "place": "일본 오사카부 오사카시 기타구 · 우메다", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_74811f4776.jpg", "thumb": "images/thumb/p_74811f4776.jpg"},
  {"file": "IMG_7299.jpg", "title": "오사카시 중앙공회당", "place": "일본 오사카부 오사카시 기타구 · 나카노시마", "caption": "", "size": "small", "music": "", "song": "", "src": "images/full/p_2786fa1248.jpg", "thumb": "images/thumb/p_2786fa1248.jpg"},
  {"file": "IMG_9204.JPG", "title": "半跏思惟像 (반가사유상)", "place": "서울특별시 용산구 · 국립중앙박물관", "caption": "", "size": "big", "music": "", "song": "", "src": "images/full/p_40a2c5091d.jpg", "thumb": "images/thumb/p_40a2c5091d.jpg"},
  {"file": "IMG_9273.jpg", "title": "부산의 밤", "place": "부산광역시 남구 · 황령산", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_da98a47c4c.jpg", "thumb": "images/thumb/p_da98a47c4c.jpg"},
  {"file": "IMG_9870.JPG", "title": "롯데월드타워", "place": "서울특별시 송파구 · 잠실", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_2c482d2fef.jpg", "thumb": "images/thumb/p_2c482d2fef.jpg"},
  {"file": "IMG_9871.JPG", "title": "天王門 (천왕문)", "place": "경기도 용인시 기흥구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_706b2dc5ce.jpg", "thumb": "images/thumb/p_706b2dc5ce.jpg"},
  {"file": "IMG_9949 (1).DNG", "title": "경희대학교 본관", "place": "서울특별시 동대문구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_27068657c9.jpg", "thumb": "images/thumb/p_27068657c9.jpg"},
  {"file": "KakaoTalk_20260726_201449922_upscayl_4x_high-fidelity-4x.png", "title": "광안대교", "place": "부산광역시 수영구 · 광안리", "caption": "", "size": "small", "music": "", "song": "", "src": "images/full/p_c163f131e3.jpg", "thumb": "images/thumb/p_c163f131e3.jpg"},
  {"file": "KakaoTalk_261216_183305.jpeg", "title": "야사카 탑", "place": "일본 교토부 교토시 히가시야마구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_1739014300.jpg", "thumb": "images/thumb/p_1739014300.jpg"},
  {"file": "KakaoTalk_261216_185403.jpeg", "title": "시부야의 밤", "place": "일본 도쿄도 시부야구", "caption": "", "size": "", "music": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e7/25/24/e725241c-d550-41ac-7084-158251af1ef9/mzaf_16829148249268362584.plus.aac.p.m4a", "song": "OH NO, OH YES! — 나카모리 아키나", "src": "images/full/p_cc42120a8b.jpg", "thumb": "images/thumb/p_cc42120a8b.jpg"},
  {"file": "KakaoTalk_261216_191012.jpeg", "title": "도쿄타워", "place": "일본 도쿄도 미나토구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_b9ad51beb8.jpg", "thumb": "images/thumb/p_b9ad51beb8.jpg"},
  {"file": "KakaoTalk_261216_191018.jpeg", "title": "도쿄 미드타운 야에스", "place": "일본 도쿄도 주오구 · 도쿄역 앞", "caption": "", "size": "", "music": "music/automatic.mp3 | https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/7d/8d/c57d8dc8-76f6-9bd0-bcc9-874500c7f022/mzaf_9292677333325369957.plus.aac.p.m4a", "song": "Automatic — 우타다 히카루", "src": "images/full/p_422ac6ab45.jpg", "thumb": "images/thumb/p_422ac6ab45.jpg"},
  {"file": "KakaoTalk_261216_193115.jpeg", "title": "아파트 숲", "place": "대구광역시 달서구", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_b58356f6d4.jpg", "thumb": "images/thumb/p_b58356f6d4.jpg"},
  {"file": "KakaoTalk_261216_194406.jpeg", "title": "벚꽃", "place": "대구광역시 중구 · 청라언덕", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_fb0b1579be.jpg", "thumb": "images/thumb/p_fb0b1579be.jpg"},
  {"file": "KakaoTalk_261216_194934.jpeg", "title": "언덕 위 마을", "place": "부산광역시 동구 · 부산역 인근", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_95dfec960e.jpg", "thumb": "images/thumb/p_95dfec960e.jpg"},
  {"file": "KakaoTalk_261216_195305.jpg", "title": "더 클라우드", "place": "일본 도쿄도 미나토구 · 아자부다이 힐스", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_d8aebbfc21.jpg", "thumb": "images/thumb/p_d8aebbfc21.jpg"},
  {"file": "KakaoTalk_261217_131142.jpeg", "title": "달", "place": "대구광역시 달성군", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_bd1251867a.jpg", "thumb": "images/thumb/p_bd1251867a.jpg"},
  {"file": "strix_1785164316672.jpg", "title": "루이 비통 메종 오사카 미도스지", "place": "일본 오사카부 오사카시 주오구 · 신사이바시", "caption": "", "size": "", "music": "", "song": "", "src": "images/full/p_88c5a5493a.jpg", "thumb": "images/thumb/p_88c5a5493a.jpg"}
];
