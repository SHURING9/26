
/* =========================================
   OUR ALBUMS · 고2 A&R 앨범 기획 프로젝트
   선생님 가이드 샘플 + 학생 17명 작품 등록
   ========================================= */

/*
  작품 등록 방법
  1. student: 학생 번호
  2. published: 공개 여부
  3. featured: 추천 앨범 여부
  4. title: 앨범명
  5. artist: 아티스트명
  6. genre: 음악 장르
  7. cover: 앨범 재킷 이미지 경로
  8. color: 이미지가 없을 때 사용할 배경색
  9. concept: 앨범 콘셉트
  10. planning: A&R 기획 의도
  11. target: 타깃 청중
  12. tracks: 수록곡 목록
  13. pdf: 기획서 PDF 경로  예) "./pdfs/student01.pdf"

  수록곡(tracks) 안에는
  - suno: Suno 공유 링크, 임베드 링크, 임베드 코드(iframe) 중 하나
  - audio: mp3 파일 경로
  - isTitle: true 이면 타이틀곡

  임베드 코드(iframe)는 따옴표가 섞여 있으므로
  백틱(`)으로 감싸세요.

  학생 작품 예시
  {
    student: "01",
    published: true,
    featured: false,
    title: "앨범명",
    artist: "아티스트명",
    genre: "Pop",
    cover: "./covers/student01.jpg",
    color: "pink",
    concept: "앨범 콘셉트",
    planning: "기획 의도",
    target: "타깃 청중",
    pdf: "./pdfs/student01.pdf",
    tracks: [
      {
        title: "곡 제목",
        description: "곡 설명",
        isTitle: true,
        suno: "https://suno.com/song/곡ID"
      }
    ]
  },

  학생 작품은 published: false로 시작합니다.
  전시할 학생 작품만 published: true로 변경하세요.
  학생 작품의 student 번호는 01~17을 유지하세요.
*/


/* ---------- 선생님 가이드 앨범 ---------- */

const teacherAlbum = {
  student: "TEACHER",
  isTeacherSample: true,
  published: true,
  featured: true,

  title: "Talk to Me, Mirror",
  artist: "ZiNA",
  genre: " Dance-pop, Alternative R&B",
  cover: "./covers/teacher-zina.png",
  color: "lavender",

  concept:
    "타인의 시선과 사회가 요구하는 모습에서 벗어나 진정한 자기 자신을 발견하고, 자신의 선택으로 삶을 살아가는 과정 ",

planning:
  "세련되고 몽환적이며 신비로운 분위기에서 시작해 따뜻하고 희망적인 분위기로 변화하는 구성\n" +
  "이 앨범은 화려한 무대 뒤에서 자신의 진짜 모습을 고민하는 아티스트의 이야기를 통해, 타인에게 보이는 모습과 실제 자신의 모습 사이의 간극을 표현하고자 한다.\n" +
  "거울을 자신을 돌아보는 매개체로 활용하여, 처음엔 자신이 누구인지 묻지만 마지막엔 스스로 자신의 정체성을 받아들이고 자기 삶의 주체가 되는 모습을 담는다.",

  target:
    "자신에 대한 타인의 평가와 기대 속에서 진정한 자아를 찾아가고 싶은 청소년 및 청년. ",

  tracks: [
    {
      title: "Behind the Lights",
      description:
        "공연이 끝난 뒤 마주하는 고독과 공허함 - 앨범의 세계관 도입"
    },
  {
  title: "Talk to ME, Mirror",
  description:
    "거울 앞에서 진짜 자신의 목소리를 찾는 이야기 - title",
  isTitle: true,
  audio: "./audio/teacher.mp3"
},
    {
      title: "Secondhand Heart",
      description:
        "타인의 기대에 맞추느라 잃어버린 감정과 선택 - 내면의 갈등(몽환적인 신스와 기타 사운드)"
    },
    {
      title: "My Own Way",
      description:
        "불완전한 자신을 받아들이고 스스로 선택하는 과정 - 변화와 성장 표현"
    },
       {
      title: "Here, As I Am",
      description:
        "꾸밈없는 자신으로 세상에 서겠다는 다짐 - 앨범의 결말과 메시지 완성"
    }
  ]
};


/* ---------- 학생 작품 17개 ---------- */

const albums = [
  {
    student: "01",
    published: true,
    featured: false,
    title: "BLUE, BELOW",
    artist: "백예린 (학생 가상 기획)",
    genre: "R&B, 인디",
    cover: "./covers/student01.png",
    color: "lavender",
    concept:
      "사랑하는 것은 마치 깊은 바다 속에 들어가 쉽게 보지 못할 존재들을 보는 것이라고 생각한다. 누군가를 생각하고, 이야기를 하고, 알아가면서 나도 몰랐던 사랑을 대하는 모습과 그 사랑의 깊은 세상까지 알 수 있다. 이런 점을 고려해 핵심주제는 '사랑에 빠지다'이고 콘셉트는 '바다'이다.",
    planning:
      "'그의 바다', 'I am not your ocean anymore' 같은 바다를 소재로한 수록곡들이 있다. 이런 노래를 듣고 연장선으로 바다를 주제로 하여 앨범을 만들면 좋겠다고 생각했다. 그리고 바다를 통해 이전에는 성장과 아픔을 느꼈다면, 이번에는 진정으로 사랑을 하고 너와 같이 있고 싶다는 생각을 전하고자 이 앨범을 만들고 싶다.\n" +
      "사랑을 빠진다면 그 사람과 둘이 깊은 바다 속으로 빠져 새로운 존재들을 발견한다는 메세지를 느꼈으면 좋겠다. 그리고 사랑을 빠진다는게 다른 사람이어도 좋지만 아티스트의 매력에 빠져 이 아티스트의 노래에 대한 숨겨진 메세지를 발견하면 좋겠다.",
    target:
      "모든 연령층, 성별이 들었으면 좋겠지만 10대 후반~30대 초반이 들었으면 좋겠다. 지금 누군가와 사랑하고 있거나, 사랑에 대한 상처를 받은 사람들.",
    pdf: "./pdfs/student01.pdf",
    tracks: [
      {
        title: "심해 속 우리",
        isTitle: true,
        suno: "https://suno.com/song/e922b2aa-2727-43e4-8ce5-833ac6ca3d81"
      }
    ]
  },
  {
    student: "02",
    published: true,
    featured: false,
    title: "UN: PLANNED (변수)",
    artist: "청려",
    genre: "어쿠스틱 팝 발라드, 소프트발라드",
    cover: "./covers/student02.png",
    color: "lavender",
    concept:
      "모든 것을 계획하고 통제해야만 살아남을 수 있었던 청려의 삶에는 달갑지 않던 변수(콩이)의 존재. 청려는 콩이를 만나고 처음으로 완벽하지 않은 무계획의 순간을 사랑하게 된다. 반려견의 무조건적인 사랑과 그로부터 받는 위안과 애정을 담은 컨셉.",
    planning:
      "(소설 속에서) 청려가 완벽과 성취 없이 살아남을 수 없는 조건 속에서 자신을 소모하며 살다가, 삶에 대한 애정을 붙이고 현재의 삶을 이어가도록 마음 먹게 해주는 반려견 콩이의 입양이다. 이를 통해 반려견과 주인의 일상 속에서 꾸밈없는 행동과 반려견의 존재 자체에서 얻는 따뜻함, 함께하는 일상의 소중한 가치를 되새기게 하고자 한다.\n" +
      "가장 평범한 순간을 특별하게 만드는 반려견의 존재를 통한 일상의 소중한 가치를 느끼기를 바란다. 내 곁의 작은 존재가 제 세상을 얼마나 다채롭고 따뜻하게 만들어주는지를 느끼고, 함께하는 하루가 얼마나 큰 선물인지를 깨닫기 바란다.",
    target:
      "티카(팬네임) & 애견인, 잔잔한 곡 러버들",
    pdf: "./pdfs/student02.pdf",
    tracks: [
      {
        title: "Unplanned",
        isTitle: true,
        suno: "https://suno.com/song/24fe717b-22fa-473f-adcc-93e0853ee9c0"
      }
    ]
  },
  {
    student: "03",
    published: true,
    featured: false,
    title: "UNFINISHED: 청춘, 그리고 성장",
    artist: "보이넥스트도어 (학생 가상 기획)",
    genre: "경쾌한 팝, R&B, 어쿠스틱 팝",
    cover: "./covers/student03.png",
    color: "mint",
    concept:
      "아직 완성되지 않은 청춘의 모습을 하나의 '책'에 비유하여 표현한다. 새로운 관계와 환경 속에서 겪는 고민과 실수, 도전과 성장을 담아내고, 하루 하루가 쌓여 소중한 나만의 '청춘'을 만든다는 메시지를 전달하고자 한다.",
    planning:
      "청춘은 언제나 즐겁고 행복한 순간만 있는 것이 아니라 고민과 실수, 새로운 도전이 함께 공존하는 과정이라고 생각한다. 이러한 청춘의 다양한 모습들이 모여 청춘을 만들어가고, 성장할 수 있다는 것을 음악으로 표현하고 싶어 이 앨범을 기획했다.\n" +
      "완벽하지 않고 서툰 모습도 청춘의 한 부분이며, 하루의 경험이 쌓여 자신만의 '청춘'을 만들어 가고, 이 경험은 나를 더욱 성장시킬 것이라는 메세지를 전달하고 싶다. 또한, 청자가 자신의 일상을 소중하게 보고, 확정되지 않은 미래에 대한 불안보다 설렘과 기대를 느끼기 바란다.",
    target:
      "10대 후반부터 20대 초반의 청소년과 청년층을 주요 청자로 설정. 특히 새로운 환경과 관계 속에서 자신의 정체성을 찾아가며 여러 감정을 경험하고 있는 사람들에게 들려주고 싶다.",
    pdf: "./pdfs/student03.pdf",
    tracks: [
      {
        title: "Just Us",
        isTitle: true,
        suno: "https://suno.com/song/21a79e1d-a283-4922-8587-3a6526fd2e2b"
      }
    ]
  },
  {
    student: "04",
    published: true,
    featured: false,
    title: "Heart Signal",
    artist: "Hearts2Hearts(하츠투하츠) (학생 가상 기획)",
    genre: "서머 청량 팝",
    cover: "./covers/student04.png",
    color: "yellow",
    concept:
      "짝사랑을 시작한 소녀의 설렘과 고민을 담은 하이틴 앨범. 좋아하는 사람을 마주쳤을 때의 긴장감, 사소한 행동에도 의미를 부여하는 모습, 마음을 전하고 싶은 용기 등을 표현",
    planning:
      "누구나 한 번쯤 겪어보는 짝사랑의 서투르고 솔직한 마음을 하츠투하츠만의 유쾌하고 상큼한 에너지로 풀어내어 깊은 공감과 미소를 자아내기 위함.\n" +
      "좋아하는 마음은 때로는 서툴고 부끄럽지만 그 자체로 충분히 아름답고 특별하다는 메시지. 짝사랑을 경험하는 사람들에게 설렘과 공감을 선사하고 자신의 감정을 솔직하게 표현하는 용기를 전하고자 함.",
    target:
      "신나고 에너제틱한 음악으로 기분 전환을 하고 싶은 10~20대 Z세대 및 K-POP 팬덤.",
    pdf: "./pdfs/student04.pdf",
    tracks: [
      {
        title: "Heart Signal",
        isTitle: true,
        suno: "https://suno.com/song/30541038-db62-4401-b880-fd60df0b0afc"
      }
    ]
  },
  {
    student: "05",
    published: true,
    featured: false,
    title: "AM 2:00",
    artist: "롱샷(LNGSHOT) (학생 가상 기획)",
    genre: "R&B, 힙합",
    cover: "./covers/student05.png",
    color: "peach",
    concept:
      "모두가 잠든 시간, 차가운 겨울 공기와 복잡한 낮의 인간관계 피로를 끄고 따뜻한 내 방 안에 혼자 남아 누리는 자유를 그린다. 누구에게 설명할 필요도 없고 타인의 기대를 맞출 필요 없는 아늑한 방 안, 고요하고 포근한 혼자만의 상태를 표현한다.",
    planning:
      "힙합과 R&B를 자유롭게 넘나들며 멤버 각자의 솔직한 개성을 선명하게 드러내는 아티스트 롱샷의 정체성과 모든 소음이 꺼진 겨울 새벽 2시 내 방 안이라는 컨셉이 만나 가장 꾸밈없고 진솔한 음악을 탄생시켰다.\n" +
      "타인의 눈치와 기대에 얽매이지 않고, 차가운 바깥세상과 분리된 아늑한 내 방 안 새벽의 고요 속의 나를 마주할 때 진짜 자유와 내면의 단단한 힘을 얻을 수 있다.",
    target:
      "트렌드를 선호하는 10, 20대, 트렌드를 알아가는 40~50대",
    pdf: "./pdfs/student05.pdf",
    tracks: [
      {
        title: "AM2:00",
        isTitle: true,
        suno: "https://suno.com/song/7196cf30-3a33-40ea-918f-ea51a5784e08"
      }
    ]
  },
  {
    student: "06",
    published: true,
    featured: false,
    title: "OFF STAGE",
    artist: "이영지 (학생 가상 기획)",
    genre: "R&B",
    cover: "./covers/student06.png",
    color: "pink",
    concept:
      "무대 위 화려한 아티스트의 모습이 아닌, 무대가 끝난 뒤의 자연스럽고 편안한 모습의 이영지를 담는다. 대기실, 연습실, 녹음실, 집 등 일상적인 공간을 배경으로 필름 카메라와 자연스러운 스냅사진 같은 시각적 연출을 활용한다.",
    planning:
      "이영지는 자신감 넘치고 유쾌한 성격으로 대중에게 뚜렷한 이미지를 형성해왔다. 하지만 무대 위의 모습만으로는 이영지의 다양한 면모를 보여주기 어렵다. 따라서 기존의 이미지에서 벗어난 새로운 모습을 보여주고자 그동안 상대적으로 주목받지 못했던 무대 밖 이영지의 자연스럽고 인간적인 매력을 발견하고자 기획하였다.\n" +
      "\"빛나는 순간만이 인생의 전부는 아니다.\" 화려한 성과나 타인의 시선에 집중하기 보다 지금 자신이 보내고 있는 일상과 소소한 순간들을 소중하게 바라보기를 바란다.",
    target:
      "일상적이고 편안한 음악을 선호하는 사람, 이영지의 음악과 개성을 좋아하는 10~20대 청년층 및 기존 팬덤.",
    pdf: "./pdfs/student06.pdf",
    tracks: [
      {
        title: "OFFSTAGE",
        isTitle: true,
        suno: "https://suno.com/song/ad6d65de-d4bb-47e6-8db9-d82ec56d06e6"
      }
    ]
  },
  {
    student: "07",
    published: true,
    featured: false,
    title: "Blue hour (블루아워)",
    artist: "엔서스",
    genre: "남돌 섬머 청량 팝",
    cover: "./covers/student07.png",
    color: "lavender",
    concept:
      "청춘 속 불안감, 청춘의 청량감 → 세계관 소개 및 설명 / 앞으로의 정체성",
    planning:
      "10~20대의 사람들이 느끼는 불안감을 모두가 가진 감정이라는 걸 소개하며 찬란한 그 시절을 즐기면 좋겠다는 바람을 나타내기 위해 만들었다.\n" +
      "청량함, 청춘의 찬란함, 청춘 속 불안감의 대중적 요소",
    target:
      "10~20대 초반, 청춘 속에서 불안감, 외로움을 가지며 살아가는 사람들.",
    pdf: "./pdfs/student07.pdf",
    tracks: [
      {
        title: "Blue Hour",
        isTitle: true,
        suno: "https://suno.com/song/64663f6c-17d9-46fc-881e-86858436d8bd"
      }
    ]
  },
  {
    student: "08",
    published: true,
    featured: false,
    title: "Energy Within You",
    artist: "YoungA",
    genre: "팝 록",
    cover: "./covers/student08.png",
    color: "mint",
    concept:
      "영양소가 체내에서 에너지로 전환되어 생명활동의 원동력이 되듯, 꿈과 열정 그리고 회복도 삶을 움직이는 에너지가 된다는 의미를 담는다. 누구나 자신만의 잠재력과 가능성이 있으며, 이를 발견할 때 더욱 성장할 수 있음을 전달한다.",
    planning:
      "음식과 여러 영양소를 섭취할 때 우리는 움직일 수 있는 힘을 얻는다. 이와 비슷하게 꿈과 열정 그리고 다시 일어남은 청춘과 자신의 삶을 꾸려나가는 힘이 될 수 있다고 생각했다. 따라서 음악을 통해 지치고, 미래에 확신이 없는 10대들에게 다시 꿈을 찾고 열정을 다할 수 있는 용기를 이끌어내고자 한다.\n" +
      "당신뿐 아니라 많은 사람들 또한 여러 고통과 불안이 있습니다. 지금 잠시 넘어졌다면, 다시 일어나봅시다. 누구나 자신만의 잠재력이 있으며, 작은 용기와 도전이 모여 큰 변화를 만들어낼 수 있습니다. → 청자가 다시 용기를 얻어 자신도 큰 가능성이 있는 존재임을 깨닫게 한다.",
    target:
      "현재 어려움이 있는 사람, 특히 10대를 주된 청자로 하고 있다. 10대들의 불안과 힘듦을 위로하고 용기를 북돋아준다.",
    pdf: "./pdfs/student08.pdf",
    tracks: [
      {
        title: "Energy Within You",
        isTitle: true,
        audio: "./audio/student08.mp3"
      }
    ]
  },
  {
    student: "09",
    published: true,
    featured: false,
    title: "MIDNIGHT ECHO",
    artist: "레드벨벳 (학생 가상 기획)",
    genre: "R&B, 네오소울, 얼터너티브 R&B, 발라드",
    cover: "./covers/student09.png",
    color: "yellow",
    concept:
      "한밤중에 떠오르는 지나간 기억과 복잡한 감정을 표현한다. 밤이라는 공간을 배경으로 사랑과 그리움, 내면의 감정을 음악적으로 풀어낸다.",
    planning:
      "레드벨벳의 Velvet 콘셉트를 바탕으로 감각적이고 세련된 R&B 중심의 앨범을 제작하고자 한다. 밤과 기억이라는 소재를 활용해 아티스트의 깊이 있는 음악적 매력을 보여 주기 위해 기획하였다.\n" +
      "지나간 기억과 감정도 자신을 이루는 소중한 일부이며, 이를 받아들이는 과정에서 성장할 수 있다는 메시지를 전달하고자 한다.",
    target:
      "10대 청소년 및 2030세대 청년 등 K-POP을 좋아하고 즐겨듣는 사람들.",
    pdf: "./pdfs/student09.pdf",
    tracks: [
      {
        title: "Midnight Echo",
        isTitle: true,
        suno: "https://suno.com/song/6482950c-6ec7-4db6-ae6b-2e215e8b91eb"
      }
    ]
  },
  {
    student: "10",
    published: true,
    featured: false,
    title: "RAW: In My World",
    artist: "최연준 (학생 가상 기획)",
    genre: "힙합, 팝, R&B",
    cover: "./covers/student10.png",
    color: "peach",
    concept:
      "연준 특유의 자유분방함, 경계없음, 무대 위의 존재감, 화려한 삶 뒤 느끼는 고독함과 외로움, 방황 등을 타이틀곡과 수록곡들을 이용하여 '최연준'을 나타내고자 한다. 강렬하고 빠른 박자로 무대 위 자유분방함, 존재감 및 카메라에 담긴 화려한 삶을 나타내고, 수록곡 끝으로 갈수록 연준이 느끼는 불안과 방황, 아이돌 '연준' 뒤에 숨겨진 날것 그대로의 '최연준'을 표현하고자 함.",
    planning:
      "많은 사람들이 아이돌이란 직업이 쉽게 돈을 벌고 편하게 일할 수 있는 직업이라 생각한다. 나 역시도 한때 아이돌에 관심을 가지지 않았을 무렵 아이돌의 삶을 사는게 쉬운 일 일것이라고만 생각했다. 그러나 연준에 대해 알게되고 아이돌이란 직업에 관심을 갖게 되었을 때 화려함과 아름다움보다는 개인이 느끼는 외로움과 방황이 가장 눈에 띄었다. 또한 '아이돌 연준'이란 프레임 뒤 '인간 최연준'을 궁금해하는 사람들은 많이 없는 것 같아 보여 '아이돌+최연준'을 앨범을 통해 나타내고자 하였다. '아이돌'도 '최연준'의 일부라서 이를 잘 드러낼 수 있는 효과적인 방법이라 생각했다. 따라서 나는 더 많은 팬들이 아이돌 연준과 최연준을 함께 기억해주길 바라는 마음으로 이를 기획하게 되었다.\n" +
      "우리와 다른 삶, 화려함을 살고 있지만 이것은 사회가 그에게 덧씌운, 진짜 최연준을 숨기는 것임을, 최연준도 우리와 별반 다르지 않은 자신에게 주어진 일을 하고 삶을 사는 인격체임을 생각했으면 좋겠다.",
    target:
      "투모로우바이투게더(연준이 속한 그룹)의 노래를 사랑하고 '최연준'이란 한 인격체를 더 알아가고 싶어하는 팬들",
    pdf: "./pdfs/student10.pdf",
    tracks: [
      {
        title: "When the Lights Go Down",
        isTitle: true,
        suno: "https://suno.com/song/ee4b184d-e0e6-4e00-bfbb-c4348f7a0a35"
      }
    ]
  },
  {
    student: "11",
    published: true,
    featured: false,
    title: "Timeless Hotel (타임리스 호텔)",
    artist: "아이유 (학생 가상 기획)",
    genre: "재즈, 스윙, 팝, R&B, 신스팝, 발라드",
    cover: "./covers/student11.png",
    color: "pink",
    concept:
      "주제: 시간과 시대가 달라져도 이어지는 인간의 삶과 감정, 그리고 그 속에서 발견하는 다양한 이야기 / 콘셉트: 시간 여행자가 우연히 발견한 신비로운 호텔에서 머물며 서로 다른 시대와 공간을 여행하는 이야기",
    planning:
      "시대마다 다른 음악과 문화를 하나의 앨범에 담아 청자들에게 색다른 음악적 경험을 제공하길 희망. 또한 과거부터 미래까지 시간 여행을 하는 듯한 독특한 세계관을 통해 아이유의 다양한 음악적 장르와 표현력을 보여주고자 함.\n" +
      "시대와 환경은 끊임없이 변하지만 그 안에서 살아가는 사람들의 감정과 이야기는 서로 연결되어 있다는 메시지를 전달하고자 함. 또한 청자들이 서로 다른 시대와 문화를 경험하며 다양성의 가치를 느끼기를 바람.",
    target:
      "연령층은 모든 세대이며 특히 여러 장르를 경험하고 싶은 음악 애호가들에게 추천한다",
    pdf: "./pdfs/student11.pdf",
    tracks: [
      {
        title: "Timeless Hotel",
        isTitle: true,
        suno: "https://suno.com/song/65a56628-4e6a-4414-9dbb-9ae71980975f"
      }
    ]
  },
  {
    student: "12",
    published: true,
    featured: false,
    title: "나루",
    artist: "AKMU (학생 가상 기획)",
    genre: "댄스팝, 신스팝",
    cover: "./covers/student12.png",
    color: "lavender",
    concept:
      "좁은 바닷목을 건너는 배가 다니는 일정한 곳이라는 뜻이다. <항해>부터 <개화>까지 자신만의 섬에서 꽃을 피운 후 다른 이에게까지 전하러 배를 타는 컨셉이다. 화합과 연대를 추구한다.",
    planning:
      "<항해>에서 <개화>까지 이어지는 앨범명에서 새로운 악뮤만의 섬을 찾아 꽃을 피운 모습을 상상했다. 여기서 다음 컨셉은 <나루>로 다른 이에게까지 전파하고자하는 의지를 담았다. 너로 가는 여정을 담음으로써 희망과 연대감을 전하고 싶다.\n" +
      "각자 자신의 섬에서 벗어나 다른 모습에 주의를 기울인다면 서로를 이해할 수 있다. 더 큰 바다로 나아가면 자신의 섬이 얼마나 작은지 알고 진정한 화합의 가치를 발견할 수 있다.",
    target:
      "모든 세대를 아우르는 악뮤의 대중성을 이용해 나이를 불문한 일반적인 대중을 청자로 세대 간 공감대를 형성하는 앨범을 기획하고자 한다.",
    pdf: "./pdfs/student12.pdf",
    tracks: [
      {
        title: "Near",
        isTitle: true,
        suno: "https://suno.com/song/690a8c63-269e-4e83-a7f7-516fef72ffa2"
      }
    ]
  },
  {
    student: "13",
    published: true,
    featured: false,
    title: "IVE the Royal",
    artist: "아이브 (학생 가상 기획)",
    genre: "댄스",
    cover: "./covers/student13.png",
    color: "mint",
    concept:
      "자신만의 궁전을 스스로 건설하고 취향에 맞게 꾸며나가는 모습. 주체적인 퀸의 이야기. 남의 인정을 기다리지 않고 스스로의 존재만으로 이미 완벽한 왕국을 완성한다는 서사.",
    planning:
      "'누구를 롤모델로 삼고있다'가 만연한 세상에서 '나'를 롤모델로 삼는 일은 자기애를 컨셉으로 하는 아이브만 할 수 있는 앨범임. 아이브를 롤모델로 여기는 팬들에게 '너'도 누군가나 자신의 꿈이 될 수 있다며 희망을 심어주는 메시지를 전달.\n" +
      "외부적인 요소에 의존하지 말고 내부적인 요소에도 집중하며 내면의 성장에 도움이 됐으면 함.",
    target:
      "11세~55세, 어린 연령층과 그들의 부모님, 20·30대의 코어 팬들",
    pdf: "./pdfs/student13.pdf",
    tracks: [
      {
        title: "Queen of Hearts",
        isTitle: true,
        suno: "https://suno.com/song/381dcafd-3cb1-4c93-8705-f73c70da2ac6"
      }
    ]
  },
  {
    student: "14",
    published: true,
    featured: false,
    title: "미완의 계절",
    artist: "한로로 (학생 가상 기획)",
    genre: "Modern Rock, Alternative Rock",
    cover: "./covers/student14.png",
    color: "yellow",
    concept:
      "아직 완성되지 않은 청춘의 불안과 방황, 성장의 과정을 담는다. 누구나 서툴고 흔들리는 시기를 겪지만, 그러한 불완전함 또한 자신만의 계절을 만들어 가는 과정이라는 메세지를 전달하고 싶다.",
    planning:
      "완벽하지 않은 청춘의 모습을 있는 그대로 담아내고 싶다. 불안과 방황 속에서도 자신만의 속도로 성장하는 사람들에게 위로와 공감을 전하기 위해 이 앨범을 기획했다.\n" +
      "아직 완성되지 않았다고 해서 우리의 시간이 의미없는 것은 아니다. 서툴고 흔들리는 순간마저도 소중한 청춘의 일부라는 것을 전하고 싶다.",
    target:
      "청춘을 보내며 고민과 불안을 경험하고, 음악을 통해 위로받고 싶은 사람",
    pdf: "./pdfs/student14.pdf",
    tracks: [
      {
        title: "미완의 계절",
        isTitle: true,
        suno: "https://suno.com/song/835fb6b8-cfdb-4bb6-a804-057d63a488f5"
      }
    ]
  },
  {
    student: "15",
    published: true,
    featured: false,
    title: "Unwritten",
    artist: "pH-1 (학생 가상 기획)",
    genre: "로파이 힙합, 얼터너티브 R&B",
    cover: "./covers/student15.png",
    color: "peach",
    concept:
      "거친 질감의 종이 위에 여러 겹 겹쳐진 반투명 트레이싱지와 그 위에 번져버린 잉크 자국을 초근접으로 감성적 묘사",
    planning:
      "끊임없이 달리며 치열하게 살아가는 현대인들과 20대 청춘들에게 때로는 '아무것도 하지 않고 쉬어가는 시간'도 삶에 꼭 필요하다는 메시지를 전하고 싶다. 바쁜 일상 속 나만의 안식처에서 온전한 휴식을 취하고 자아 성찰을 하는 순간을 기록하고자 이 앨범을 기획했다.\n" +
      "\"내가 정말 원하는 삶은 무엇인가?\"라는 질문에 스스로 답할 수 있는 용기를 얻기를 바란다. 남들의 속도에 휩쓸려 길을 잃었을 때 내면의 목소리에 귀를 기울이며 스스로 온전히 이해하고 수용하는 따뜻한 치유와 성찰의 시간이 되기를 바란다.",
    target:
      "바쁜 일상 속에서 위로와 여유가 필요한 2030 청춘남녀, 복잡한 생각에서 벗어나 편안하게 들을 수 있는 감성적인 힙합, 알앤비 음악을 선호하는 리스너",
    pdf: "./pdfs/student15.pdf",
    tracks: [
      {
        title: "Unwritten",
        isTitle: true,
        suno: "https://suno.com/song/91cf403c-2a84-490d-aa8b-4b7048ef0eb3"
      }
    ]
  },
  {
    student: "16",
    published: true,
    featured: false,
    title: "BE FREE (자유롭게)",
    artist: "김재중 (학생 가상 기획)",
    genre: "팝, 록발라드",
    cover: "./covers/student16.png",
    color: "pink",
    concept:
      "핵심주제는 자유. 틀에 얽매이지 않고 자신만의 음악과 색깔로 자유롭게 표현.",
    planning:
      "틀에 얽매이기보단 자신이 하고 싶은 것을 하며 자유롭게 세상을 살아가라는 메시지를 이 앨범을 통해 전달하고 싶어서.\n" +
      "남들의 시선이나 정해진 틀에 얽매이지 말고 자신만의 길을 자유롭게 걸어가자는 메시지를 전달한다. 누구나 자신만의 색깔과 가능성을 가지고 있으며, 스스로를 믿고 도전하자는 의미를 담고 있다.",
    target:
      "락, 댄스, 발라드를 좋아하는 사람",
    pdf: "./pdfs/student16.pdf",
    tracks: [
      {
        title: "나만의 궤도",
        isTitle: true,
        suno: "https://suno.com/song/4e3df9ad-486e-4c47-a73e-56d059768dc9"
      }
    ]
  },
  {
    student: "17",
    published: true,
    featured: false,
    title: "마음번역소 (The Heart Translation Bureau)",
    artist: "레드벨벳 (학생 가상 기획)",
    genre: "Pop, R&B, Synth-pop, Ballad",
    cover: "./covers/student17.png",
    color: "pink",
    concept:
      "말로 표현되지 못한 마음과 잘못 전달된 감정들이 모이는 가상의 '마음 번역소'를 배경으로 함. 멤버들은 번역소의 직원이 되어 다양한 사람들의 마음을 만나고, 이를 해석하는 과정에서 자신의 내면과 감정까지 발견.",
    planning:
      "사람마다 마음을 표현하고 받아들이는 방식은 다르지만, 우리는 종종 타인의 마음을 이해하지 못하거나 자신의 감정을 숨기기도 함. 이런 마음들이 모이는 가상의 번역소 공간을 통해 사람 사이의 소통과 이해의 과정을 표현하고자 함.\n" +
      "모든 마음이 완벽하게 전달되거나 번역될 수는 없음. 하지만 서로의 마음을 이해하려는 노력 자체가 소통의 시작이 될 수 있다는 것을 전하고 싶음.",
    target:
      "자신의 감정을 표현하는데 서툴거나, 타인의 마음을 이해하고 관계를 이어 나가는 과정에서 고민하는 사람들",
    pdf: "./pdfs/student17.pdf",
    tracks: [
      {
        title: "빨간 우체통 (Red Mailbox)",
        isTitle: true,
        suno: "https://suno.com/song/25142956-8669-47b4-b892-b2e89b376e66"
      }
    ]
  }
];


/* ---------- 공통 요소 ---------- */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

const albumList = document.getElementById("album-list");
const albumCount = document.getElementById("album-count");
const emptyMessage = document.getElementById("empty-message");
const albumSection = document.querySelector(".album-section");
const albumHero = document.querySelector(".album-hero");
const albumDetail = document.getElementById("album-detail");
const detailContent = document.getElementById("detail-content");
const closeDetailButton = document.getElementById("close-detail");
const searchInput = document.getElementById("album-search");
const genreFilter = document.getElementById("genre-filter");
const featuredSection = document.getElementById("featured-section");
const featuredAlbumContainer = document.getElementById("featured-album");

const coverColors = {
  pink: "linear-gradient(135deg, #f6b8d5, #d8b9f5)",
  lavender: "linear-gradient(135deg, #bdb4f0, #9dbfe8)",
  mint: "linear-gradient(135deg, #b9eadb, #d9edb1)",
  yellow: "linear-gradient(135deg, #ffe6a6, #ffcdb9)",
  peach: "linear-gradient(135deg, #ffcdb9, #f6b8d5)"
};


/* ---------- 공개 작품 관리 ---------- */

// 선생님 샘플은 항상 공개.
// 학생 작품은 published: true인 작품만 공개.
function getPublishedAlbums() {
  return [
    teacherAlbum,
    ...albums.filter(album =>
      album.published === true &&
      album.title.trim() !== ""
    )
  ];
}


/* ---------- 앨범 재킷 ---------- */

function getCoverMarkup(album, className = "album-cover") {
  if (album.cover) {
    return `
      <img
        class="${className}"
        src="${escapeHTML(album.cover)}"
        alt="${escapeHTML(album.title)} 앨범 재킷"
        loading="lazy"
      >
    `;
  }

  const background =
    coverColors[album.color] || coverColors.lavender;

  return `
    <div
      class="${className} cover-placeholder"
      style="background: ${background}"
      role="img"
      aria-label="${escapeHTML(album.title)} 앨범 재킷 준비 중"
    >
      <span>${album.isTeacherSample ? "TEACHER'S GUIDE" : "OUR ALBUMS"}</span>
      <strong>${escapeHTML(album.title)}</strong>
    </div>
  `;
}


/* ---------- Suno 음악 ---------- */

// 곡 ID가 들어 있으면 사이트 안에 플레이어를 보여 주고,
// 짧은 공유 링크(suno.com/s/...)는 새 창에서 여는 버튼을 보여 줍니다.
function getSunoMarkup(value, title) {
  const text = String(value ?? "").trim();

  const songId = text.match(
    /suno\.com\/(?:embed|song)\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i
  );

  if (songId) {
    return `
      <iframe
        class="suno-player"
        src="https://suno.com/embed/${songId[1]}"
        title="${escapeHTML(title)} Suno 플레이어"
        allow="autoplay; encrypted-media; fullscreen"
        loading="lazy"
      ></iframe>
    `;
  }

  const link = text.match(
    /https:\/\/(?:www\.)?suno\.com\/[^\s"'<>]+/i
  );

  if (link) {
    return `
      <a
        class="suno-link"
        href="${escapeHTML(link[0])}"
        target="_blank"
        rel="noopener noreferrer"
      >♫ Suno에서 듣기 ↗</a>
    `;
  }

  return "";
}


/* ---------- 장르 필터 ---------- */

function renderGenreOptions() {
  const previousValue = genreFilter.value || "all";

  const genres = [
    ...new Set(
      getPublishedAlbums()
        .map(album => album.genre)
        .filter(genre => genre && genre !== "미분류")
    )
  ].sort((a, b) => a.localeCompare(b, "ko"));

  genreFilter.innerHTML = `
    <option value="all">모든 장르</option>
    ${genres.map(genre => `
      <option value="${escapeHTML(genre)}">
        ${escapeHTML(genre)}
      </option>
    `).join("")}
  `;

  genreFilter.value =
    genres.includes(previousValue) ? previousValue : "all";
}


/* ---------- 검색 ---------- */

function getFilteredAlbums() {
  const query = searchInput.value
    .trim()
    .toLocaleLowerCase();

  const selectedGenre = genreFilter.value;

  return getPublishedAlbums().filter(album => {
    const searchableText = [
      album.student,
      album.title,
      album.artist,
      album.genre,
      album.concept,
      album.isTeacherSample ? "선생님 가이드 샘플" : ""
    ].join(" ").toLocaleLowerCase();

    const matchesSearch = searchableText.includes(query);

    const matchesGenre =
      selectedGenre === "all" ||
      album.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });
}


/* ---------- 앨범 목록 ---------- */

function renderAlbums() {
  const publishedAlbums = getPublishedAlbums();
  const filteredAlbums = getFilteredAlbums();

  albumCount.textContent =
    `${filteredAlbums.length} / ${publishedAlbums.length} Albums`;

  emptyMessage.hidden = filteredAlbums.length > 0;

  if (publishedAlbums.length === 0) {
    emptyMessage.textContent =
      "학생들의 앨범이 완성되면 이곳에 전시됩니다.";
  } else {
    emptyMessage.textContent =
      "검색 결과가 없어요. 다른 검색어나 장르를 선택해 보세요.";
  }

  albumList.innerHTML = filteredAlbums.length
    ? filteredAlbums.map(album => `
        <article
          class="album-card ${album.isTeacherSample ? "teacher-sample-card" : ""}"
          role="button"
          tabindex="0"
          data-student="${escapeHTML(album.student)}"
          aria-label="${escapeHTML(album.title)} 상세 정보 보기"
        >
          ${getCoverMarkup(album)}

          ${album.isTeacherSample
            ? `<span class="sample-label">선생님 가이드 · 샘플</span>`
            : ""}

          <h3>${escapeHTML(album.title)}</h3>

          <p class="album-artist">
            ${escapeHTML(album.artist)}
          </p>

          <span class="album-genre">
            ${escapeHTML(album.genre)}
          </span>
        </article>
      `).join("")
    : `
        <p class="no-results">
          검색 결과가 없어요. 다른 검색어나 장르를 선택해 보세요.
        </p>
      `;
}


/* ---------- 추천 앨범 ---------- */

function renderFeaturedAlbum() {
  const hasActiveFilter =
    searchInput.value.trim() !== "" ||
    genreFilter.value !== "all";

  const featuredAlbum = getPublishedAlbums().find(
    album => album.featured === true
  );

  if (hasActiveFilter || !featuredAlbum) {
    featuredSection.hidden = true;
    return;
  }

  featuredSection.hidden = false;

  featuredAlbumContainer.innerHTML = `
    <article
      class="featured-card ${featuredAlbum.isTeacherSample ? "teacher-sample-card" : ""}"
      role="button"
      tabindex="0"
      data-student="${escapeHTML(featuredAlbum.student)}"
      aria-label="추천 앨범 ${escapeHTML(featuredAlbum.title)} 상세 정보 보기"
    >
      ${getCoverMarkup(featuredAlbum)}

      <div class="featured-copy">
        <p class="eyebrow">
          ${featuredAlbum.isTeacherSample
            ? "TEACHER'S GUIDE · SAMPLE"
            : "FEATURED ALBUM"}
        </p>

        <h3>${escapeHTML(featuredAlbum.title)}</h3>

        <p>
          ${escapeHTML(featuredAlbum.artist)}
          · ${escapeHTML(featuredAlbum.genre)}
        </p>

        <p>${escapeHTML(featuredAlbum.concept)}</p>

        <span class="featured-open">앨범 만나보기 →</span>
      </div>
    </article>
  `;
}


/* ---------- 앨범 상세 화면 ---------- */

function openAlbum(studentNumber) {
  const album = getPublishedAlbums().find(
    item => item.student === String(studentNumber)
  );

  if (!album) return;

  const tracks = Array.isArray(album.tracks)
    ? album.tracks
    : [];
   const titleTrack =
  tracks.find(track => track.isTitle) || null;

  detailContent.innerHTML = `
    <div class="detail-layout">
     
<div class="detail-cover-column">
  ${getCoverMarkup(album, "detail-cover")}

  <div class="title-track-player">
    <p class="title-track-label">
      ♫ TITLE TRACK
    </p>

    ${titleTrack ? `
      <h3 class="title-track-name">
        ${escapeHTML(titleTrack.title)}
      </h3>

      ${getSunoMarkup(titleTrack.suno, titleTrack.title) || (titleTrack.audio ? `
        <audio
          class="title-track-audio"
          controls
          preload="none"
          aria-label="${escapeHTML(titleTrack.title)} 재생"
        >
          <source
            src="${escapeHTML(titleTrack.audio)}"
            type="audio/mpeg"
          >
          브라우저에서 오디오 재생을 지원하지 않습니다.
        </audio>
      ` : `
        <p class="title-track-pending">
          음원이 등록되면 재생할 수 있어요.
        </p>
      `)}
    ` : `
      <p class="title-track-pending">
        타이틀곡 정보 준비 중
      </p>
    `}
  </div>
</div>


      <div class="detail-info">
        <p class="eyebrow">
          ${album.isTeacherSample
            ? "TEACHER'S GUIDE · SAMPLE ALBUM"
            : "ALBUM INFORMATION"}
        </p>

        <h2>${escapeHTML(album.title)}</h2>

        <p>
          ${escapeHTML(album.artist)}
          · ${escapeHTML(album.genre)}
        </p>

        ${album.isTeacherSample
          ? `
            <p class="sample-notice">
              수업 참고용으로 제작한 선생님 가이드 앨범입니다.
              앨범 기획과 디자인의 예시를 살펴보세요.
            </p>
          `
          : ""}

        ${album.pdf ? `
          <a
            class="pdf-link"
            href="${escapeHTML(album.pdf)}"
            target="_blank"
            rel="noopener noreferrer"
          >📄 앨범 기획서 보기 (PDF)</a>
        ` : ""}

        <div class="detail-description">
          <h3>앨범 콘셉트</h3>
          <p>${escapeHTML(album.concept || "정보 준비 중")}</p>
        </div>

        <div class="detail-description">
          <h3>A&R 기획 의도</h3>
          <p>${escapeHTML(album.planning || "정보 준비 중")}</p>
        </div>

        <div class="detail-description">
          <h3>타깃 청중</h3>
          <p>${escapeHTML(album.target || "정보 준비 중")}</p>
        </div>

        <div class="track-section" ${
          tracks.length === 1 && tracks[0].isTitle ? "hidden" : ""
        }>
          <h3>수록곡</h3>

          ${tracks.length ? `
            <ol class="track-list">
              ${tracks.map((track, index) => `
                <li class="track-item">
                  <span class="track-number">
                    ${String(index + 1).padStart(2, "0")}
                  </span>

                  <div class="track-body">
                    <strong>${escapeHTML(track.title)}</strong>
                    <span class="track-description">
                      ${escapeHTML(track.description || "")}
                    </span>
                    ${track.isTitle ? "" : getSunoMarkup(track.suno, track.title)}
                  </div>
                </li>
              `).join("")}
            </ol>
          ` : `
            <p class="empty-message">수록곡 정보 준비 중</p>
          `}
        </div>
      </div>
    </div>
  `;

  albumHero.hidden = true;
  albumSection.hidden = true;
  featuredSection.hidden = true;
  albumDetail.hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ---------- 목록으로 돌아가기 ---------- */

function closeAlbumDetail() {
  albumDetail.hidden = true;
  detailContent.innerHTML = ""; // 재생 중인 음악 멈추기
  albumHero.hidden = false;
  albumSection.hidden = false;

  renderAlbums();
  renderFeaturedAlbum();

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ---------- 카드 이벤트 ---------- */

function handleAlbumActivation(event) {
  const card = event.target.closest("[data-student]");

  if (!card) return;

  if (event.type === "keydown") {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
  }

  openAlbum(card.dataset.student);
}

albumList.addEventListener("click", handleAlbumActivation);
albumList.addEventListener("keydown", handleAlbumActivation);

featuredAlbumContainer.addEventListener(
  "click",
  handleAlbumActivation
);

featuredAlbumContainer.addEventListener(
  "keydown",
  handleAlbumActivation
);

searchInput.addEventListener("input", () => {
  renderAlbums();
  renderFeaturedAlbum();
});

genreFilter.addEventListener("change", () => {
  renderAlbums();
  renderFeaturedAlbum();
});

closeDetailButton.addEventListener("click", closeAlbumDetail);


/* ---------- 최초 실행 ---------- */

renderGenreOptions();
renderAlbums();
renderFeaturedAlbum();
