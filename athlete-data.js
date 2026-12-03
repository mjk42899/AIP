'use strict';

const athleteProfiles = {
  "쇼트트랙": [
    {
      "name": "최민정",
      "event": "여자 1,000m·1,500m",
      "record": "2018·2022 동계올림픽 1,500m 연속 금메달",
      "bio": "여러 바퀴에 걸쳐 속도를 끌어올리다가 바깥쪽으로 추월하는 장면을 눈여겨보세요. 개인전과 계주를 모두 뛰어요.",
      "source": "https://isu-skating.com/en/short-track/skaters/minjeong-choi/",
      "image": "athlete-photos/choi-minjeong.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Choi_Min-jeong_in_2026.jpg",
      "credit": "Republic of Korea",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      "name": "김길리",
      "event": "여자 1,000m·1,500m",
      "record": "2026 동계올림픽 1,500m·3,000m 계주 금메달",
      "bio": "긴 거리에서 앞 선수의 움직임을 읽다가 막판에 속도를 높여요. 계주에서는 교대 직후 어떻게 자리를 잡는지 보세요.",
      "source": "https://isu-skating.com/en/news/kim-gilli-double-olympic-gold-milano-cortina-2026-olympic/",
      "image": "athlete-photos/kim-gilli.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Kim_Gil-li_in_2026.jpg",
      "credit": "Republic of Korea",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "스피드스케이팅": [
    {
      "name": "김민선",
      "event": "여자 500m·1,000m",
      "record": "2022–23 ISU 월드컵 500m 시즌 종합 1위",
      "bio": "500m가 주 종목이에요. 출발 뒤 첫 100m에서 얼마나 빠르게 속도를 붙이는지, 마지막 코너에서 그 속도를 유지하는지 보세요.",
      "source": "https://isu-skating.com/en/speed-skating/skaters/min-sun-kim/",
      "image": "athlete-photos/kim-minsun.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Min-Sun_Kim_2022_01.jpg",
      "credit": "Cephas",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "피겨스케이팅": [
    {
      "name": "차준환",
      "event": "남자 싱글",
      "record": "2023 세계선수권 은메달",
      "bio": "쿼드러플 점프와 긴 활주가 특징이에요. 큰 점프를 마친 뒤 음악에 맞춰 스텝으로 이어 가는 구간을 보세요.",
      "source": "https://isu-skating.com/en/figure-skating/skaters/junhwan-cha/",
      "image": "athlete-photos/cha-junhwan.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Junhwan_Cha_2025_Worlds_Free_Skate_09.jpg",
      "credit": "FloweringDagwood",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    {
      "name": "신지아",
      "event": "여자 싱글",
      "record": "주니어 세계선수권 4회 연속 은메달",
      "bio": "주니어 무대를 거쳐 시니어에 올라왔어요. 점프 착지 뒤 활주가 끊기지 않고 안무로 이어지는지 보세요.",
      "source": "https://isu-skating.com/en/figure-skating/skaters/jia-shin/",
      "image": "athlete-photos/shin-jia.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Jia_SHIN_of_South_Korea_at_the_2026_Winter_Olympics_by_YantsImages_06_(cropped).jpg",
      "credit": "YantsImages",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "봅슬레이": [
    {
      "name": "김진수",
      "event": "남자 봅슬레이 파일럿",
      "record": "한국 대표팀 남자 2인승·4인승 출전",
      "bio": "썰매를 모는 파일럿이에요. 출발을 함께 밀어 준 팀원들이 모두 탑승한 뒤 코너에서 썰매가 어떤 선을 그리는지 보세요.",
      "source": "https://www.ibsf.org/en/races-and-results",
      "image": "athlete-photos/kim-jinsu.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:2019-01-05_2-man_Bobsleigh_at_the_2018-19_Bobsleigh_World_Cup_Altenberg_by_Sandro_Halank%E2%80%93147.jpg",
      "credit": "Sandro Halank",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      "name": "원윤종",
      "event": "남자 봅슬레이 파일럿 · 은퇴",
      "record": "2018 평창 동계올림픽 4인승 은메달",
      "bio": "평창에서 한국 봅슬레이 첫 올림픽 메달을 이끈 파일럿이에요. 당시 4인승은 독일 팀과 같은 기록으로 공동 은메달을 땄어요.",
      "source": "https://www.olympics.com/en/olympic-games/pyeongchang-2018/results/bobsleigh/four-man",
      "image": "athlete-photos/won-yunjong.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:2019-01-05_2-man_Bobsleigh_at_the_2018-19_Bobsleigh_World_Cup_Altenberg_by_Sandro_Halank%E2%80%93126.jpg",
      "credit": "Sandro Halank",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "스켈레톤": [
    {
      "name": "정승기",
      "event": "남자 스켈레톤",
      "record": "2023 IBSF 세계선수권 동메달",
      "bio": "출발 구간에서 달리며 속도를 붙인 뒤 머리부터 썰매에 올라타요. 초반 출발 기록과 마지막 구간 기록을 함께 보면 흐름이 보여요.",
      "source": "https://www.ibsf.org/fileadmin/user_upload/News/imported/Images/2023-2024_Winter_Season/WC_3_Innsbruck/Preview_BMW_IBSF_WorldCup_3_23-24_INN.pdf",
      "image": "athlete-photos/jung-seunggi.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:2023-01-20_Men's_Skeleton_(IBSF_World_Cup_Bob_%26_Skeleton_2022-23_Altenberg_and_European_Championships_2023)_by_Sandro_Halank%E2%80%93051.jpg",
      "credit": "Sandro Halank",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "루지": [
    {
      "name": "아일린 프리쉐",
      "event": "여자 1인승 · 은퇴",
      "record": "2018 평창 동계올림픽 여자 1인승 8위",
      "bio": "평창과 베이징 올림픽에 한국 대표로 출전했어요. 누운 자세에서 어깨와 다리의 작은 움직임으로 썰매 방향을 조절해요.",
      "source": "https://www.olympics.com/en/olympic-games/pyeongchang-2018/results/luge/singles-women",
      "image": "athlete-photos/frisch.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:2018-11-21_Aileen_Christina_Frisch_by_Sandro_Halank.jpg",
      "credit": "Sandro Halank",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "스노보드": [
    {
      "name": "최가온",
      "event": "여자 하프파이프",
      "record": "2026 동계올림픽 여자 하프파이프 금메달",
      "bio": "파이프 양쪽 벽을 번갈아 타며 점프와 회전을 연결해요. 한 번의 큰 점프에 더해, 연속 착지 뒤에도 속도와 높이를 유지하는지 보세요.",
      "source": "https://www.korea.net/NewsFocus/Sports/view?articleId=287484",
      "image": "athlete-photos/choi-gaon.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:President_Lee_Jae_Myung_hosts_luncheon_to_celebrate_Olympic_national_team_-_55131390783_(Choi_Ga-on).jpg",
      "credit": "Republic of Korea",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      "name": "이상호",
      "event": "남자 평행대회전",
      "record": "2018 평창 동계올림픽 평행대회전 은메달",
      "bio": "두 선수가 나란히 출발하는 알파인 스노보드 종목을 타요. 좌우 기문을 통과할 때 보드의 날을 얼마나 빠르게 바꾸는지 보세요.",
      "source": "https://www.fis-ski.com/DB/general/athlete-biography.html?competitorid=163744&sectorcode=SB&type=career",
      "image": "athlete-photos/lee-sangho.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Lee_Sang-Ho_%28KOR%29_2020.jpg",
      "credit": "유사나헬스사이언스코리아",
      "license": "https://creativecommons.org/licenses/by/3.0/"
    }
  ],
  "알파인 스키": [
    {
      "name": "정동현",
      "event": "남자 회전·대회전",
      "record": "2022 베이징 동계올림픽 남자 회전 21위",
      "bio": "기문 간격이 짧은 회전과 조금 더 넓은 대회전에 출전해요. 다음 기문으로 넘어가기 전 몸이 먼저 방향을 잡는 순간을 보세요.",
      "source": "https://www.fis-ski.com/DB/general/athlete-biography.html?categorycode=OWG&competitorid=93945&sectorcode=AL&type=result",
      "image": "athlete-photos/jung-donghyun.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Jung_Dong-hyun_%28KOR%29_-_Bormio_-_Alpine_skiing_at_the_2026_Winter_Olympics_%E2%80%93_Men%27s_giant_slalom_-_03.jpg",
      "credit": "Dispe",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  ],
  "크로스컨트리 스키": [
    {
      "name": "김마그너스",
      "event": "남자 스프린트·거리 경기",
      "record": "2016 동계청소년올림픽 금메달 2개",
      "bio": "한국 대표로 평창 올림픽에 출전했어요. 언덕에서는 폴과 스키를 함께 써서 어떻게 속도를 유지하는지 보세요.",
      "source": "https://www.fis-ski.com/DB/general/results.html?competitorid=186439&raceid=26679&sectorcode=CC",
      "image": "athlete-photos/kim-magnus.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Magnus_Kim_%28cropped%29.jpg",
      "credit": "pleclown",
      "license": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  ],
  "스키점프": [
    {
      "name": "최흥철",
      "event": "남자 노멀힐·라지힐",
      "record": "한국 대표로 동계올림픽 6회 출전",
      "bio": "도약대 끝에서 몸을 펴는 순간과, 착지할 때 한 발을 앞으로 내미는 텔레마크 자세를 눈여겨보세요.",
      "source": "https://www.fis-ski.com/DB/general/athlete-biography.html?categorycode=OWG&competitorid=10064&sectorcode=JP&type=result",
      "image": "athlete-photos/choi-heungchul.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Choi_Heung-chul_Oslo_2011_%28qualification_round%2C_normal_hill%29.jpg",
      "credit": "Tadeusz Mieczyński",
      "license": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  ],
  "바이애슬론": [
    {
      "name": "티모페이 랍신",
      "event": "남자 스프린트·추적",
      "record": "2018·2022 동계올림픽 한국 대표",
      "bio": "스키로 달린 직후 엎드려 쏘기와 서서 쏘기를 해요. 사격대에 멈춘 뒤 호흡을 가다듬고 첫발을 쏘기까지를 보세요.",
      "source": "https://www.biathlonworld.com/athlete/lapshin-timofei/BTRUS10302198801",
      "image": "athlete-photos/lapshin.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:2023-02-14_BMW_IBU_World_Championships_Biathlon_Oberhof_2023_%E2%80%93_Men_20_km_Individual_by_Sandro_Halank%E2%80%93079.jpg",
      "credit": "Sandro Halank",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "컬링": [
    {
      "name": "김은정",
      "event": "여자 4인조 · 스킵",
      "record": "2018 평창 동계올림픽 여자 컬링 은메달",
      "bio": "팀 킴의 스킵으로 하우스 쪽에서 작전을 지시하고, 보통 엔드의 마지막 두 스톤을 던져요. 남은 스톤을 보며 공격과 수비를 바꾸는 순간을 보세요.",
      "source": "https://worldcurling.org/2024/01/gangwon-legacy/",
      "image": "athlete-photos/kim-eunjung.jpg",
      "photoSource": "https://commons.wikimedia.org/wiki/File:Kim_Eun-jung_at_2025_Curling_Super_League.jpg",
      "credit": "Trainholic",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ]
};
