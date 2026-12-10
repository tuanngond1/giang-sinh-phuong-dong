/* =========================================================================
   CẤU HÌNH GAME "GIẢI CỨU GIÁNG SINH PHƯƠNG ĐÔNG"
   -------------------------------------------------------------------------
   Bạn chỉ cần sửa CHỮ nằm giữa hai dấu ngoặc kép "...".
   - Mỗi câu song ngữ có dạng { en: "tiếng Anh", vi: "tiếng Việt" }.
   - Đừng xóa dấu ngoặc kép, dấu phẩy, dấu ngoặc nhọn { } hay ngoặc vuông [ ].
   - Tên cán bộ để trống "" thì game chỉ hiện chức danh.
   ========================================================================= */
window.CONFIG = {
  VERSION: "1.0",

  /* Đường link đăng ký chương trình AI Buddy (dùng ở cuối game).
     Mã QR trong thư mời và nút "Đăng ký tham gia" đều tự tạo từ đường link này:
     đổi link ở đây là QR đổi theo, không phải làm gì thêm. */
  REGISTRATION_URL: "https://script.google.com/macros/s/AKfycbyVfuUA94w8QfL3qIutbA9rHeaoHQVcV3_oTwqIsUrGrFru8jWmqfJBzZaD4Op8JyJHyQ/exec",

  /* Đường link bảng xếp hạng (để trống thì dùng bảng trên máy).
     Cách lấy đường link: xem file HUONG-DAN-TRIEN-KHAI.md, bước 1 đến bước 4.
     Dán vào giữa hai dấu ngoặc kép, đường link kết thúc bằng /exec */
  LEADERBOARD_URL: "https://script.google.com/macros/s/AKfycbyrjLttJL-TlkkrUbwD6h1CNZnpu_59eJ095rzj1DCKA46m1Ub_bhcE7cPor60-GVOZGg/exec",

  /* Chế độ thử nghiệm.
     openStairs: true  = cho lên phòng Hiệu trưởng ngay để xem thử cảnh.
     openStairs: false = cầu thang bị chăng dây cho đến khi đủ 4 superpower.
     fourPowers: true  = bấm "Chơi lại từ đầu" (hoặc chơi lần đầu) là có sẵn 4 superpower,
                         bỏ qua 4 mật thư để thử ngay màn thầy Hiệu trưởng và màn cuối.
     Nhớ đổi cả hai về false trước khi gửi game cho sinh viên. */
  TEST: {
    openStairs: false,
    fourPowers: false
  },

  /* Tên và chức danh cán bộ */
  STAFF: {
    NPC1: { name: "", role: { en: "Security Guard", vi: "Bác bảo vệ" } },
    NPC2: { name: "", role: { en: "Librarian", vi: "Cô thủ thư" } },
    NPC3: { name: "", role: { en: "Canteen Lady", vi: "Cô căng tin" } },
    NPC4: { name: "", role: { en: "Technician", vi: "Anh kỹ thuật" } },
    NPC5: { name: "", role: { en: "Student Affairs Officer", vi: "Cô phòng Công tác sinh viên" } },
    NPC6: { name: "Ms Hải Anh – Officer", role: { en: "Language Center Officer", vi: "Cô Hải Anh - Chuyên viên" } },
    PRINCIPAL: { name: "", role: { en: "The Rector", vi: "Thầy Hiệu trưởng" } }
  },

  /* Thông tin sự kiện (dùng ở thư mời cuối game) */
  EVENT: {
    date: { en: "Monday, 21 December 2026", vi: "Sáng thứ Hai, 21/12/2026" },
    time: { en: "09:00–10:00 (check-in from 08:45)", vi: "09h00–10h00 (check-in từ 08h45)" },
    place: { en: "Keangnam training site", vi: "Địa điểm đào tạo Keangnam" }
  },

  SLOGAN: { en: "AI by my side, my work, my pride!", vi: "AI kề vai, tự làm bài, giỏi lâu dài" },
  BUDDY_CATCHPHRASE: { en: "I explain. You decide!", vi: "Buddy giải thích, còn bạn quyết định nhé!" },

  /* Chữ trên giao diện */
  UI: {
    title: { en: "Save Christmas at Phuong Dong", vi: "Giải cứu Giáng sinh Phương Đông" },
    subtitle: { en: "It is too hot for Christmas!", vi: "Nóng quá, Giáng sinh sắp bị hủy rồi!" },
    namePlaceholder: "Your name / Tên của bạn",
    nameNote: { en: "Your name and time will be on the leaderboard.", vi: "Tên và thời gian của bạn sẽ hiện trên bảng xếp hạng." },
    nameError: { en: "Please type 2 to 16 letters.", vi: "Tên cần từ 2 đến 16 ký tự." },
    play: { en: "Play", vi: "Chơi" },
    loading: { en: "Loading...", vi: "Đang tải..." },
    noWebGL: { en: "Sorry! This device cannot show 3D.", vi: "Xin lỗi, máy này không hiển thị được hình 3D. Bạn hãy thử Chrome hoặc một máy khác." },
    noThree: { en: "The game cannot load. Check the Internet.", vi: "Không tải được game. Bạn hãy kiểm tra mạng Internet rồi mở lại." },
    talk: { en: "Talk", vi: "Nói chuyện" },
    open: { en: "Open", vi: "Mở cửa" },
    goUp: { en: "Go up", vi: "Lên lầu" },
    goDown: { en: "Go down", vi: "Xuống lầu" },
    autoWalk: { en: "Auto walk", vi: "Tự đi" },
    next: { en: "Next", vi: "Tiếp theo" },
    arrived: { en: "You are here!", vi: "Đã đến nơi!" },
    locked: { en: "Closed! Get 4 superpowers first.", vi: "Chưa mở! Cần đủ 4 superpower trước đã." },
    hintDesktop: { en: "Move: WASD, arrow keys or click. Press E to talk.", vi: "Di chuyển: phím WASD, phím mũi tên hoặc bấm chuột xuống đất. Phím E để nói chuyện hoặc mở cửa." },
    hintTouch: { en: "Move: use the joystick or tap the ground.", vi: "Di chuyển: kéo cần điều khiển hoặc chạm vào mặt đất. Chạm vào một người để nói chuyện." },
    dlgNext: { en: "Next", vi: "Tiếp" },
    dlgDone: { en: "OK", vi: "Xong" },
    skip: { en: "Skip", vi: "Bỏ qua" },
    sound: { en: "Sound on/off", vi: "Bật/tắt tiếng" },
    soundOn: { en: "Sound on", vi: "Đã bật tiếng" },
    soundOff: { en: "Sound off", vi: "Đã tắt tiếng" }
  },

  /* Tên hiển thị của Buddy và El Niño trong khung hội thoại */
  CHARACTERS: {
    BUDDY: { en: "Buddy", vi: "Pet AI của bạn" },
    ELNINO: { en: "El Niño", vi: "Cậu bé nắng nóng" }
  },

  /* =======================================================================
     LỜI THOẠI
     - Mỗi dòng: { who: "AI NÓI", en: "tiếng Anh", vi: "tiếng Việt" }
     - "who" là mã người nói, đừng sửa: BUDDY, ELNINO, NPC1 (bác bảo vệ),
       NPC2 (cô thủ thư), NPC3 (cô căng tin), NPC4 (anh kỹ thuật),
       NPC5 (cô phòng Công tác sinh viên), NPC6 (cô Hải Anh - Chuyên viên phòng 106),
       PRINCIPAL (thầy Hiệu trưởng).
     - {name} sẽ được thay bằng tên người chơi.
     - Có thể thêm hoặc bớt dòng, nhớ giữ dấu phẩy giữa các dòng.
     ======================================================================= */
  DIALOG: {
    /* Cảnh mở đầu ở cổng trường (tự chạy, mỗi dòng khoảng 3 giây) */
    intro: [
      { who: "NPC1", en: "Welcome to UPD! Phew, it is so hot!", vi: "Chào cháu đến trường! Ôi chao, nóng quá!" },
      { who: "NPC1", en: "I fan with my hat. It does not help.", vi: "Bác lấy mũ ra quạt mà chẳng ăn thua gì." },
      { who: "NPC1", en: "The yard is that way. Good luck!", vi: "Sân trường ở phía kia. Chúc cháu may mắn!" },
      { who: "BUDDY", en: "Hi {name}! I am Buddy, your AI pet.", vi: "Chào {name}! Mình là Buddy, pet AI của bạn." },
      { who: "BUDDY", en: "The heat made me so small!", vi: "Nóng quá nên mình teo bé bằng nắm tay rồi!" },
      { who: "ELNINO", en: "Hello, tourist! No Christmas this year!", vi: "Chào khách du lịch! Năm nay Giáng sinh nghỉ nhé!" },
      { who: "BUDDY", en: "I explain. You decide! Follow the light.", vi: "Buddy giải thích, còn bạn quyết định nhé! Đi theo cột sáng nào." }
    ],

    /* Lần đầu nói chuyện với từng người */
    greet: {
      NPC1: [
        { who: "NPC1", en: "Hot, hot, hot! My hat is my fan now.", vi: "Nóng quá! Cái mũ giờ thành cái quạt của bác rồi." },
        { who: "NPC1", en: "Go on! The yard is that way.", vi: "Đi đi cháu, sân trường ở phía kia." }
      ],
      ELNINO: [
        { who: "ELNINO", en: "Welcome to my beach, tourist!", vi: "Chào mừng khách du lịch đến bãi biển của tớ!" },
        { who: "ELNINO", en: "This is my parking space. I park my chair here!", vi: "Ô đỗ xe này tớ chiếm rồi nhé. Tớ đặt ghế nằm phơi nắng ngay đây!" },
        { who: "BUDDY", en: "He is not scary. He is just very hot.", vi: "Cậu ấy không đáng sợ đâu, chỉ là nóng quá thôi." }
      ],
      NPC2: [
        { who: "NPC2", en: "Shh! Welcome to the library.", vi: "Suỵt! Chào em đến thư viện." },
        { who: "NPC2", en: "My books are sweating. I dry them one by one.", vi: "Sách đổ mồ hôi hết rồi, cô đang lau từng cuốn đây." },
        { who: "NPC2", en: "I hug this cool fan all day.", vi: "Cả ngày cô chỉ ôm cái quạt hơi nước này thôi." }
      ],
      NPC3: [
        { who: "NPC3", en: "Hello! Do you want ice cream?", vi: "Chào em! Ăn kem không?" },
        { who: "NPC3", en: "Oh no, it melted. Now it is ice cream soup!", vi: "Ôi, kem chảy hết rồi. Giờ cô bán canh kem!" },
        { who: "BUDDY", en: "Ice cream soup? Yummy... I think.", vi: "Canh kem á? Chắc là... ngon." }
      ],
      NPC4: [
        { who: "NPC4", en: "Hi! Please wait. I am talking to my AC.", vi: "Chào em! Đợi anh chút, anh đang dỗ cục nóng điều hòa." },
        { who: "NPC4", en: "Come on, little AC. Please work again!", vi: "Ngoan nào cục nóng ơi, chạy lại đi mà!" },
        { who: "NPC4", en: "It says it is too hot to work.", vi: "Nó bảo trời nóng quá, nó không muốn làm việc." }
      ],
      NPC5: [
        { who: "NPC5", en: "Hello! I am tying red bows for Christmas.", vi: "Chào em! Cô đang buộc nơ đỏ đón Giáng sinh." },
        { who: "NPC5", en: "But look at our snowman. He is a pancake now!", vi: "Nhưng nhìn người tuyết bông kìa, xẹp thành cái bánh rồi!" },
        { who: "NPC5", en: "Our tree is sad too. It needs cold weather.", vi: "Cây thông cũng héo rũ rồi. Nó cần trời lạnh." }
      ],
      NPC6: [
        { who: "NPC6", en: "Number 001, please!", vi: "Mời số 001!" },
        { who: "NPC6", en: "Oh, it is only you. Welcome to Room 106!", vi: "À, có mỗi em thôi. Chào mừng đến phòng 106!" },
        { who: "NPC6", en: "I wear my Christmas sweater too early. So hot!", vi: "Mặc áo len Giáng sinh sớm quá, nóng ơi là nóng!" },
        { who: "NPC6", en: "Bring me solved letters. Then you get superpowers!", vi: "Em mang mật thư đã giải về đây để nhận superpower nhé." }
      ],
      PRINCIPAL: [
        { who: "PRINCIPAL", en: "Hello! Sorry, my papers are flying.", vi: "Chào em! Thông cảm, giấy tờ của thầy đang bay tứ tung." },
        { who: "PRINCIPAL", en: "Three fans, and it is still hot!", vi: "Ba cái quạt mà vẫn nóng!" },
        { who: "PRINCIPAL", en: "Come back with four superpowers, OK?", vi: "Khi nào đủ bốn superpower thì quay lại gặp thầy nhé." }
      ]
    },

    /* Nói chuyện lại lần nữa */
    again: {
      NPC1: [{ who: "NPC1", en: "Still hot! Go, go!", vi: "Vẫn nóng lắm! Đi đi cháu!" }],
      ELNINO: [{ who: "ELNINO", en: "Shh, tourist. I am getting a tan.", vi: "Suỵt, khách du lịch. Tớ đang tắm nắng." }],
      NPC2: [{ who: "NPC2", en: "Shh! My books are still sweating.", vi: "Suỵt! Sách của cô vẫn đang đổ mồ hôi." }],
      NPC3: [{ who: "NPC3", en: "Ice cream soup? Still sweet!", vi: "Canh kem không em? Vẫn ngọt lịm!" }],
      NPC4: [{ who: "NPC4", en: "Shh! I think the AC is listening.", vi: "Suỵt! Hình như cục nóng sắp nghe lời rồi." }],
      NPC5: [{ who: "NPC5", en: "Our snowman is still a pancake.", vi: "Người tuyết vẫn đang là cái bánh." }],
      NPC6: [{ who: "NPC6", en: "Number 001, please! Oh, you again.", vi: "Mời số 001! À, lại là em." }],
      PRINCIPAL: [{ who: "PRINCIPAL", en: "Four superpowers first, OK?", vi: "Đủ bốn superpower rồi quay lại nhé." }]
    },

    /* Khi nhân viên trao phong bì mật thư (hiện sau lời chào lần đầu) */
    letter: {
      NPC2: [
        { who: "NPC2", en: "Oh no! The heat melted my Christmas card.", vi: "Ôi không! Trời nóng làm chảy mất tấm thiệp Giáng sinh của cô." },
        { who: "NPC2", en: "All the words fell off. Please help!", vi: "Chữ rơi ra hết rồi. Em giúp cô với!" },
        { who: "BUDDY", en: "Letter 1! Let's open it.", vi: "Mật thư 1 đây! Mở ra xem nào." }
      ],
      NPC3: [
        { who: "NPC3", en: "Nam wrote our Christmas menu.", vi: "Bạn Nam viết giúp cô bảng thực đơn Giáng sinh." },
        { who: "NPC3", en: "I think it has mistakes. Please check!", vi: "Hình như có lỗi đấy. Em xem lại giúp cô!" },
        { who: "BUDDY", en: "Letter 2! I find mistakes. You fix them.", vi: "Mật thư 2! Buddy tìm lỗi, bạn tự sửa nhé." }
      ],
      NPC4: [
        { who: "NPC4", en: "Your Buddy looks very hot.", vi: "Pet AI của em trông say nắng quá." },
        { who: "NPC4", en: "Hot AI can say wrong things. Check it!", vi: "AI bị nóng dễ nói sai lắm. Nhớ kiểm lại nhé!" },
        { who: "BUDDY", en: "Me? I am always right! ...I think.", vi: "Buddy á? Buddy luôn đúng! ...Chắc vậy." }
      ],
      NPC5: [
        { who: "NPC5", en: "The last superpower needs a brave voice.", vi: "Superpower cuối cần một người dám nói tiếng Anh thành tiếng." },
        { who: "NPC5", en: "Can you speak English out loud?", vi: "Em nói to bằng tiếng Anh được không?" },
        { who: "BUDDY", en: "Letter 4! Let's practise together.", vi: "Mật thư 4! Mình cùng tập nói nào." }
      ]
    },

    /* Nói chuyện lại khi mật thư còn đang giải dở */
    letterAgain: [
      { who: "BUDDY", en: "Let's try the letter again!", vi: "Mình giải tiếp mật thư nhé!" }
    ],

    /* Mang phong bì đã giải về phòng 106: cô Hải Anh gọi số, kiểm phong bì,
       mời ký nhận. Mỗi nhóm [ ... ] là một lần (lần 1 đến lần 4). */
    award: [
      [
        { who: "NPC6", en: "Number 001, please!", vi: "Mời số 001!" },
        { who: "NPC6", en: "Let me see your letter... Solved! Very good.", vi: "Để xem phong bì nào... Đã giải! Tốt lắm." },
        { who: "NPC6", en: "Ask the right word, call the right cloud. Sign here, please.", vi: "Biết hỏi đúng từ thì gọi được đúng mây. Ký nhận vào đây em." }
      ],
      [
        { who: "NPC6", en: "Number 001, please! Oh, you again.", vi: "Mời số 001! À, lại là em." },
        { who: "NPC6", en: "Letter 2... Solved! Nice work.", vi: "Mật thư 2... Đã giải! Hay lắm." },
        { who: "NPC6", en: "Fix your own writing, call the wind. Sign here, please.", vi: "Tự sửa được bài thì gọi được gió. Ký nhận vào đây em." }
      ],
      [
        { who: "NPC6", en: "Number 001, please!", vi: "Mời số 001!" },
        { who: "NPC6", en: "Letter 3... Solved! You checked well.", vi: "Mật thư 3... Đã giải! Em kiểm lại kỹ lắm." },
        { who: "NPC6", en: "Check again, and the rain comes right. Sign here, please.", vi: "Biết kiểm lại thì mưa đến đúng chỗ. Ký nhận vào đây em." }
      ],
      [
        { who: "NPC6", en: "Number 001... the last one!", vi: "Mời số 001... lần cuối nhé!" },
        { who: "NPC6", en: "Letter 4... Solved! What a loud voice!", vi: "Mật thư 4... Đã giải! Giọng to rõ quá!" },
        { who: "NPC6", en: "Speak out, and the cold comes in. Sign here, please.", vi: "Dám nói thành tiếng thì gọi được gió rét. Ký nhận vào đây em." }
      ]
    ],

    /* Lời Buddy sau khi bấm thử từng superpower (lần 1 đến lần 4) */
    tryDone: [
      { en: "Clouds! The sun is not so hot now.", vi: "Mây kéo đến rồi! Nắng dịu hẳn." },
      { en: "Whoosh! What a nice wind!", vi: "Vù vù! Gió mát quá!" },
      { en: "Rain! Little drops everywhere.", vi: "Mưa phùn lất phất rồi!" },
      { en: "Brrr! I can see my breath!", vi: "Brrr! Thở ra cả khói luôn!" }
    ],

    /* Sau superpower thứ tư */
    awardLast: [
      { who: "NPC6", en: "Phew! Let me wipe my face.", vi: "Phù! Để lau mồ hôi cái đã." },
      { who: "NPC6", en: "Cloud, wind, rain, cold: OK. But snow needs the Rector's signature.", vi: "Mây, gió, mưa, rét có đủ rồi. Còn tuyết thì phải có chữ ký thầy Hiệu trưởng." },
      { who: "BUDDY", en: "The stairs are open. Let's go up!", vi: "Cầu thang mở rồi. Lên gặp thầy Hiệu trưởng thôi!" }
    ],

    /* Nói chuyện với cô Hải Anh sau khi đã đủ 4 superpower */
    npc6Done: [
      { who: "NPC6", en: "Snow? Ask the Rector upstairs!", vi: "Tuyết á? Lên lầu xin chữ ký thầy Hiệu trưởng nhé!" }
    ],

    /* El Niño phản ứng khi người chơi bước ra sân sau mỗi superpower (lần 1 đến lần 4) */
    elnino: [
      [
        { who: "ELNINO", en: "Hey! Who turned off the light?", vi: "Ơ! Ai tắt đèn thế?" },
        { who: "BUDDY", en: "That is our Cloud Call!", vi: "Superpower Gọi Mây của tụi mình đấy!" }
      ],
      [
        { who: "ELNINO", en: "My umbrella! Come back!", vi: "Ô của tớ! Quay lại đây!" }
      ],
      [
        { who: "ELNINO", en: "Rain in my coconut! Now it is just water.", vi: "Mưa rơi vào cốc dừa! Giờ thành nước lã rồi." }
      ],
      [
        { who: "ELNINO", en: "Achoo! So cold! Where is my towel?", vi: "Hắt xì! Lạnh quá! Khăn tắm của tớ đâu?" },
        { who: "BUDDY", en: "He is wearing his beach towel now!", vi: "Cậu ấy quấn khăn tắm luôn rồi kìa!" }
      ]
    ]
  },

  /* Chữ trên bảng nhận superpower ở phòng 106 */
  SP_UI: {
    title: { en: "Superpower {n}", vi: "Superpower {n}" },
    receipt: { en: "Superpower receipt", vi: "Phiếu nhận superpower" },
    number: "No. 001",
    nameLbl: { en: "Name", vi: "Họ tên" },
    powerLbl: { en: "Superpower", vi: "Superpower" },
    signHere: { en: "Tap here to sign", vi: "Chạm vào đây để ký nhận" },
    signAsk: { en: "Sign here, please.", vi: "Ký nhận vào ô này em nhé." },
    opening: { en: "Now I open the jar...", vi: "Giờ mở lọ superpower nào..." },
    got: { en: "New superpower:", vi: "Superpower mới:" },
    buddyGrow: { en: "Wow! I feel bigger! Try it now!", vi: "Ồ! Buddy to ra rồi này! Bấm thử superpower đi!" },
    tryIt: { en: "Try it!", vi: "Thử ngay!" },
    done: { en: "OK", vi: "Xong" },
    lookOutside: { en: "Go outside and see the weather!", vi: "Ra sân xem thời tiết thay đổi thế nào nhé!" },
    stairsOpen: { en: "The stairs are open now!", vi: "Cầu thang lên phòng Hiệu trưởng đã mở!" },
    slotLocked: { en: "Not yet! Get it in Room 106.", vi: "Chưa có! Giải mật thư rồi nhận ở phòng 106 nhé." },
    snowLocked: { en: "Snow needs the Rector's signature.", vi: "Tuyết cần chữ ký thầy Hiệu trưởng." }
  },

  /* =======================================================================
     MÀN XIN PHÉP THẦY HIỆU TRƯỞNG
     - Lựa chọn trả lời chỉ bằng tiếng Anh (chuỗi "text").
     - Câu đúng có ok: true. Chọn sai không bị cộng giây.
     ======================================================================= */
  RECTOR: {
    formTitle: { en: "Application: Christmas weather", vi: "Đơn xin đón Giáng sinh đúng thời tiết" },
    qCount: { en: "Question {n} of 3", vi: "Câu hỏi {n}/3" },
    open: [
      { who: "PRINCIPAL", en: "Come in. I am reading a sick note from the air conditioner.", vi: "Em vào đi. Thầy đang duyệt đơn xin nghỉ ốm của cái điều hòa." },
      { who: "BUDDY", en: "Be polite! This is the last door!", vi: "Nói lịch sự vào nhé, đây là cửa ải cuối!" },
      { who: "PLAYER", en: "Here is my application, please.", vi: "Em xin nộp đơn ạ." },
      { who: "PRINCIPAL", en: "Christmas weather... This is new. I have three questions.", vi: "Xin đón Giáng sinh đúng thời tiết... Đơn này thầy chưa gặp bao giờ. Thầy hỏi em ba câu." }
    ],
    questions: [
      {
        q: { en: "Ask me in English, please.", vi: "Em xin bằng tiếng Anh xem nào." },
        options: [
          { text: "Give me snow!", reply: { en: "I am not a snow machine.", vi: "Thầy không phải máy bán tuyết tự động." } },
          { text: "Snow. Now.", reply: { en: "Too short. I did not hear it.", vi: "Ngắn quá, thầy chưa kịp nghe đã hết." } },
          { text: "May we have a cold Christmas, please?", ok: true, reply: { en: "Very polite. Step one: OK.", vi: "Lịch sự. Duyệt bước một." } }
        ]
      },
      {
        q: { en: "How many degrees do you want?", vi: "Em xin bao nhiêu độ?" },
        options: [
          { text: "40°C", reply: { en: "Go outside. It is free there.", vi: "Thế thì em ra sân, ngoài đó có sẵn." } },
          { text: "−30°C", reply: { en: "I have only one coat.", vi: "Thầy chỉ có một cái áo khoác thôi em." } },
          { text: "18°C", ok: true, reply: { en: "Good for a sweater. OK.", vi: "Vừa đủ mặc áo len. Hợp lý." } }
        ]
      },
      {
        q: { en: "When does the snow fall?", vi: "Tuyết rơi lúc nào?" },
        options: [
          { text: "During the exam", reply: { en: "Nice try. No.", vi: "Ý đồ rõ quá. Không duyệt." } },
          { text: "Only in your office", reply: { en: "Thank you, but I have work to do.", vi: "Em chu đáo, nhưng thầy còn phải làm việc." } },
          { text: "After class", ok: true, reply: { en: "Good. Study first, snow later.", vi: "Được. Học xong rồi mới được chơi tuyết." } }
        ]
      }
    ],
    condTitle: { en: "The Rector's rules", vi: "Điều kiện của thầy" },
    condIntro: { en: "OK! But I will add some rules.", vi: "Được! Nhưng thầy ghi thêm vài điều kiện." },
    conditions: [
      { en: "No snow on the attendance list.", vi: "Tuyết không được rơi vào sổ điểm danh." },
      { en: "No wind on exam papers.", vi: "Gió không được thổi bay bài thi." },
      { en: "Rain takes a break at break time.", vi: "Mưa nghỉ vào giờ ra chơi." },
      { en: "El Niño needs an exit pass.", vi: "Bạn El Niño phải có giấy ra cổng." }
    ],
    next: { en: "Next", vi: "Tiếp" },
    stampHere: { en: "Stamp here", vi: "Chỗ đóng dấu" },
    stampTry: { en: "Now, my stamp...", vi: "Giờ thì đóng dấu..." },
    inkDry: { en: "The ink is dry. Too hot.", vi: "Mực khô hết vì nóng rồi." },
    buddyRain: { en: "Tap Rain Call! One drop is OK.", vi: "Bấm Hô Mưa đi! Chỉ cần đúng một giọt thôi." },
    dropOk: { en: "One drop. Perfect!", vi: "Đúng một giọt. Tuyệt!" },
    approved: { en: "APPROVED", vi: "DUYỆT" },
    stamped: { en: "Approved!", vi: "Duyệt!" },
    end: [
      { who: "PRINCIPAL", en: "I have had this since June.", vi: "Thầy chuẩn bị từ tháng Sáu." },
      { who: "PRINCIPAL", en: "Go. Tell El Niño: visiting time is over.", vi: "Đi đi em. Nhắn bạn El Niño là hết giờ thăm trường rồi." },
      { who: "BUDDY", en: "Look out the window! El Niño is still there.", vi: "Nhìn qua cửa sổ kìa! El Niño vẫn nằm dưới sân." }
    ],
    snowGot: { en: "New superpower: ❄️ Snow Call!", vi: "Superpower mới: Gọi Tuyết!" },
    /* nói chuyện lại với thầy sau khi đã được duyệt */
    after: [
      { who: "PRINCIPAL", en: "Go, go! El Niño is in the yard.", vi: "Đi đi em! El Niño đang ở dưới sân đấy." }
    ]
  },

  /* =======================================================================
     MÀN PHÉP THUẬT CUỐI Ở SÂN
     ======================================================================= */
  FINALE: {
    title: { en: "The final magic", vi: "Phép thuật cuối" },
    open: [
      { who: "ELNINO", en: "Papers? I am on holiday!", vi: "Giấy tờ gì? Tớ đang nghỉ mát mà!" },
      { who: "PLAYER", en: "Look! The Rector says APPROVED!", vi: "Nhìn này! Thầy Hiệu trưởng đã DUYỆT rồi!" },
      { who: "ELNINO", en: "Approved?! Oh no...", vi: "Duyệt rồi á?! Thôi xong..." },
      { who: "BUDDY", en: "Now tap the superpowers in order!", vi: "Giờ bấm lần lượt từng superpower nào!" }
    ],
    tapKey: { en: "Cloud, Wind, Rain, Cold, Snow", vi: "Mây, Gió, Mưa, Rét, Tuyết" },
    tapHint: { en: "Tap the glowing superpower!", vi: "Bấm vào ô superpower đang sáng!" },
    tapWrong: { en: "Not that one. Tap the glowing one!", vi: "Chưa đúng ô. Bấm ô đang sáng nhé!" },
    /* lời sau mỗi lần bấm (Mây, Gió, Mưa, Rét, Tuyết) */
    layers: [
      { who: "ELNINO", en: "Hey! Where is my sun?", vi: "Ơ! Mặt trời của tớ đâu rồi?" },
      { who: "ELNINO", en: "Too windy! My hair is flying!", vi: "Gió quá! Tóc tớ bay hết rồi!" },
      { who: "ELNINO", en: "Rain again? This is not a beach!", vi: "Lại mưa à? Thế này đâu phải bãi biển!" },
      { who: "ELNINO", en: "Brrr! My towel is not warm!", vi: "Brrr! Khăn tắm chẳng ấm gì cả!" },
      { who: "BUDDY", en: "Snowflakes! One more step!", vi: "Có bông tuyết rồi! Còn một bước nữa!" }
    ],
    holdKey: { en: "Last step", vi: "Bước cuối" },
    holdQ: "Hold the button and read aloud.",
    holdBtn: { en: "Hold", vi: "Giữ nút" },
    holdHint: { en: "Hold for 3 seconds and read aloud!", vi: "Giữ nút 3 giây và đọc thật to câu thần chú!" },
    holdShort: { en: "A bit longer! Keep reading.", vi: "Giữ lâu hơn chút nữa, đọc tiếp nào!" },
    snowNow: { en: "It is snowing! We did it!", vi: "Tuyết rơi rồi! Mình làm được rồi!" },
    shiver: [
      { who: "ELNINO", en: "B-b-brrr! So... c-c-cold!", vi: "L-l-lạnh... lạnh quá!" },
      { who: "BUDDY", en: "Poor El Niño. Give him a scarf!", vi: "Tội El Niño quá. Tặng cậu ấy một chiếc khăn đi!" }
    ],
    scarfKey: { en: "A gift for El Niño", vi: "Quà cho El Niño" },
    scarfHint: { en: "Tap to give a scarf.", vi: "Bấm để tặng khăn quàng." },
    giveScarf: { en: "Give a scarf", vi: "Tặng khăn" },
    bye: [
      { who: "ELNINO", en: "OK, OK! I will go to another beach. Merry Christmas!", vi: "Thôi được rồi! Tớ đi tìm bãi biển khác. Giáng sinh vui vẻ nhé!" }
    ],
    gate: [
      { who: "ELNINO", en: "Here is my exit pass.", vi: "Giấy ra cổng của tớ đây ạ." },
      { who: "NPC1", en: "OK! Bye-bye, El Niño!", vi: "Được rồi! Tạm biệt El Niño nhé!" }
    ],
    merry: [
      { who: "PRINCIPAL", en: "Merry Christmas, {name}!", vi: "Giáng sinh an lành, {name}!" },
      { who: "BUDDY", en: "AI by my side, my work, my pride!", vi: "AI kề vai, tự làm bài, giỏi lâu dài!" }
    ],
    endTitle: { en: "Merry Christmas!", vi: "Giáng sinh an lành!" },
    endTime: { en: "{name} saved Christmas at Phuong Dong in {time}!", vi: "{name} đã cứu Giáng sinh Phương Đông trong {time}!" },
    playAgain: { en: "Play again", vi: "Chơi lại" }
  },

  /* =======================================================================
     THƯ MỜI (hiện ở cuối game). Ngày giờ và địa điểm lấy từ mục EVENT ở trên.
     ======================================================================= */
  INVITE: {
    title: { en: "Invitation", vi: "Thư mời" },
    join: { en: "Join the AI Buddy programme!", vi: "Mời bạn tham gia chương trình AI Buddy." },
    dateLbl: { en: "Date", vi: "Ngày" },
    timeLbl: { en: "Time", vi: "Giờ" },
    placeLbl: { en: "Place", vi: "Địa điểm" },
    scan: { en: "Scan to register", vi: "Quét mã QR để đăng ký" },
    register: { en: "Register", vi: "Đăng ký tham gia" },
    noQr: { en: "No QR code. Tap the button.", vi: "Chưa hiện được mã QR. Bạn bấm nút bên dưới để đăng ký nhé." },
    buddy: { en: "See you on Monday! I explain. You decide!", vi: "Hẹn gặp bạn sáng thứ Hai nhé! Buddy giải thích, còn bạn quyết định!" }
  },

  /* =======================================================================
     BẢNG XẾP HẠNG (hiện ngay dưới thư mời)
     ======================================================================= */
  BOARD: {
    title: { en: "Leaderboard – Top 10", vi: "Bảng xếp hạng – 10 bạn nhanh nhất" },
    loading: { en: "Loading...", vi: "Đang tải bảng xếp hạng..." },
    local: { en: "Leaderboard on this device", vi: "Bảng xếp hạng trên máy này" },
    yourRank: { en: "Your rank", vi: "Hạng của bạn" },
    empty: { en: "No players yet.", vi: "Chưa có ai trên bảng." },
    note: { en: "Time includes +5s for each wrong answer.", vi: "Thời gian đã cộng 5 giây cho mỗi lần trả lời sai." }
  },

  /* =======================================================================
     BỐN MẬT THƯ
     - Câu hỏi, lựa chọn và đáp án chỉ bằng tiếng Anh (chuỗi thường "...").
     - Lời Buddy và nút bấm song ngữ { en, vi }.
     - Đừng sửa các dòng "type" và "npc".
     ======================================================================= */
  LETTER_UI: {
    key: { en: "Key", vi: "Chìa khóa" },
    stamp: { en: "SOLVED", vi: "ĐÃ GIẢI" },
    keyGot: { en: "You learned a key:", vi: "Bạn vừa học được chìa khóa:" },
    goOn: { en: "Take it to Room 106", vi: "Mang về phòng 106" },
    goBack: { en: "Take the letter to Room 106!", vi: "Mang mật thư đã giải về phòng 106 nhé!" },
    elim: { en: "I take away one wrong answer.", vi: "Buddy bỏ bớt một đáp án sai giúp bạn." },
    right: { en: "Yes! Well done.", vi: "Đúng rồi! Giỏi lắm." },
    askBuddy: { en: "Ask Buddy", vi: "Hỏi Buddy" },
    cont: { en: "Continue", vi: "Chơi tiếp" },
    newGame: { en: "New game", vi: "Chơi lại từ đầu" },
    saved: { en: "Saved game: letter {n} of 4", vi: "Đã lưu: đang ở mật thư {n}/4" },
    savedDone: { en: "Saved game: 4 letters done", vi: "Đã lưu: đã xong cả 4 mật thư" }
  },

  LETTERS: [
    {
      type: "words", npc: "NPC2",
      title: { en: "Letter 1: The melted card", vi: "Mật thư 1: Tấm thiệp bị chảy" },
      key: { en: "Ask about words", vi: "Hỏi từ" },
      step1: "Match the words with the pictures.",
      words: [
        { word: "snow", pic: "❄️", en: "It is white and cold.", vi: "tuyết", example: "I like snow." },
        { word: "gift", pic: "🎁", en: "You give it to a friend.", vi: "món quà", example: "This gift is for you." },
        { word: "scarf", pic: "🧣", en: "You wear it on your neck.", vi: "khăn quàng cổ", example: "I wear a scarf." },
        { word: "cold", pic: "🥶", en: "Not hot.", vi: "lạnh", example: "It is cold today." }
      ],
      tapWord: { en: "Tap a word. I will explain it.", vi: "Chạm vào một từ, Buddy sẽ giải thích nghĩa." },
      pickWord: { en: "Tap a word first.", vi: "Chạm vào một từ trước đã nhé." },
      hintMatch: { en: "Not this picture. Read my clue again.", vi: "Chưa khớp rồi. Đọc lại lời giải thích của Buddy nhé." },
      matchGood: { en: "Match! Now tap another word.", vi: "Khớp rồi! Chạm vào từ tiếp theo nào." },
      step2: "Choose the correct word.",
      sentence: "It is ___ today. I wear a scarf.",
      options: ["hot", "cold", "gift"],
      answer: "cold",
      step2Buddy: { en: "Which word? You decide!", vi: "Chọn từ nào? Bạn quyết định nhé!" },
      hint2: { en: "Look: I wear a scarf. Why?", vi: "Nhìn vế sau: phải quàng khăn thì trời thế nào?" },
      outro: { en: "Ask me the meaning. You choose the word!", vi: "Gặp từ lạ thì hỏi Buddy nghĩa. Còn chọn từ nào là việc của bạn!" }
    },
    {
      type: "fix", npc: "NPC3",
      title: { en: "Letter 2: The Christmas menu", vi: "Mật thư 2: Thực đơn Giáng sinh" },
      key: { en: "Check my writing", vi: "Sửa bài" },
      step1: "Find 2 wrong sentences.",
      boardTitle: "Christmas Menu – by Nam",
      intro: { en: "Ask me about a sentence. Then you decide.", vi: "Bấm \"Hỏi Buddy\" ở từng câu. Câu nào sai thì chạm vào câu đó." },
      sentences: [
        { text: "I am hungry.", ok: true, buddy: { en: "This one is OK.", vi: "Câu này ổn." } },
        { text: "She like hot chocolate.", ok: false, wrong: "like", fixes: ["like", "likes"], answer: "likes",
          buddy: { en: "Look at the verb after She.", vi: "Chủ ngữ là She thì động từ cần thêm gì đó ở cuối." } },
        { text: "We are happy.", ok: true, buddy: { en: "This one is OK.", vi: "Câu này ổn." } },
        { text: "He have a cookie.", ok: false, wrong: "have", fixes: ["have", "has"], answer: "has",
          buddy: { en: "Look at the verb after He.", vi: "Với He, động từ have phải đổi dạng." } }
      ],
      fixPrompt: "Choose the correct word.",
      hintOk: { en: "Hmm, this one is OK. Ask me first!", vi: "Câu này đúng mà. Hỏi Buddy trước rồi hãy chọn!" },
      oneMore: { en: "Good! Find one more.", vi: "Tốt lắm! Tìm thêm một câu sai nữa." },
      outro: { en: "I find the mistake. You fix it!", vi: "Buddy chỉ lỗi và giải thích. Bạn tự sửa thì mới nhớ lâu!" }
    },
    {
      type: "check", npc: "NPC4",
      title: { en: "Letter 3: Buddy is too hot", vi: "Mật thư 3: Buddy say nắng" },
      key: { en: "Double-check", vi: "Kiểm lại" },
      step1: "True or false?",
      trueLabel: "True",
      falseLabel: "False",
      statements: [
        { text: "Christmas is in December.", answer: true,
          sure: { en: "Yes! 25 December.", vi: "Chắc chắn! Ngày 25 tháng 12." },
          tech: { en: "Yes, it is on 25 December.", vi: "Đúng rồi, Giáng sinh là ngày 25/12." } },
        { text: "Snow is hot.", answer: false,
          sure: { en: "Oops! Snow is cold.", vi: "Ôi, Buddy nhầm. Tuyết thì lạnh." },
          tech: { en: "No! Snow is very cold.", vi: "Không đâu! Tuyết lạnh lắm." } },
        { text: "A year has ten months.", answer: false,
          sure: { en: "Let me count... twelve months!", vi: "Để Buddy đếm lại... mười hai tháng!" },
          tech: { en: "No. A year has twelve months.", vi: "Không. Một năm có mười hai tháng." } },
        { text: "AI Buddy is on 21 December.", answer: true,
          sure: { en: "Yes! Monday, 21 December.", vi: "Đúng rồi, sáng thứ Hai 21/12." },
          tech: { en: "Yes. It is on Monday morning, 21 December.", vi: "Đúng, sáng thứ Hai ngày 21/12." } }
      ],
      sureBtn: { en: "Are you sure?", vi: "Bạn có chắc không?" },
      techBtn: { en: "Ask the technician", vi: "Hỏi anh kỹ thuật" },
      buddyHot: { en: "I am very, very sure!", vi: "Buddy chắc chắn trăm phần trăm! (Đang say nắng đấy...)" },
      mustCheck: { en: "First, press a check button.", vi: "Câu đầu tiên: hãy bấm một nút kiểm tra trước khi trả lời." },
      hint: { en: "Hmm. Check me with a button first.", vi: "Hừm. Bấm nút kiểm tra để xem lại lời Buddy nhé." },
      outro: { en: "I sound sure, but I can be wrong. Check again!", vi: "Buddy nói rất tự tin, kể cả lúc sai. Nhớ kiểm lại nhé!" }
    },
    {
      type: "speak", npc: "NPC5",
      title: { en: "Letter 4: The magic words", vi: "Mật thư 4: Thần chú" },
      key: { en: "Practise speaking", vi: "Nói thử" },
      step1: "Put the words in order.",
      /* {name} = tên người chơi. Mỗi câu là danh sách chữ theo đúng thứ tự. */
      sentences: [
        ["My", "name", "is", "{name}"],
        ["I", "am", "a", "student"],
        ["I", "love", "Christmas"]
      ],
      tapTiles: { en: "Tap the words in order.", vi: "Chạm vào các chữ theo đúng thứ tự." },
      hint: { en: "Start with \"{first}\".", vi: "Câu bắt đầu bằng chữ \"{first}\" nhé." },
      elimOrder: { en: "I put one word in place for you.", vi: "Buddy đặt sẵn giúp bạn một chữ." },
      good: { en: "Great! Listen to me read it.", vi: "Giỏi lắm! Nghe Buddy đọc mẫu nhé." },
      step2: "Hold the button and read aloud.",
      holdBtn: { en: "Hold", vi: "Giữ nút" },
      holdHint: { en: "Hold for 3 seconds and read aloud!", vi: "Giữ nút 3 giây và đọc thật to câu trên!" },
      holdShort: { en: "A bit longer! Keep reading.", vi: "Giữ lâu hơn chút nữa, đọc tiếp nào!" },
      holdDone: { en: "Wow! Loud and clear!", vi: "Tuyệt! Nói to và rõ lắm!" },
      outro: { en: "Practise with me first. Then speak to people!", vi: "Tập nói với Buddy trước, rồi nói thật với mọi người!" }
    }
  ],

  /* Tên các cảnh */
  SCENES: {
    yard: { en: "Campus yard", vi: "Sân trường" },
    hall: { en: "1st floor hallway", vi: "Hành lang tầng 1" },
    room106: { en: "Room 106", vi: "Phòng 106" },
    library: { en: "Library", vi: "Thư viện" },
    rector: { en: "Rector's Office", vi: "Phòng Hiệu trưởng" }
  },

  /* Tên các điểm đến (cột sáng) */
  PLACES: {
    library: { en: "Library", vi: "Thư viện" },
    canteen: { en: "Canteen", vi: "Quầy căng tin" },
    technician: { en: "Air conditioners", vi: "Dàn cục nóng điều hòa" },
    tree: { en: "Christmas tree", vi: "Cây thông Noel" },
    room106: { en: "Room 106", vi: "Phòng 106" },
    rector: { en: "Rector's Office", vi: "Phòng Hiệu trưởng" },
    elnino: { en: "El Niño", vi: "Chỗ El Niño nằm" }
  },

  /* 5 ô superpower ở góc màn hình */
  SUPERPOWERS: [
    { icon: "☁️", en: "Cloud Call", vi: "Gọi Mây" },
    { icon: "💨", en: "Wind Call", vi: "Gọi Gió" },
    { icon: "🌧️", en: "Rain Call", vi: "Hô Mưa" },
    { icon: "🥶", en: "Cold Call", vi: "Gọi Rét" },
    { icon: "❄️", en: "Snow Call", vi: "Gọi Tuyết" }
  ],

  /* Chữ trên các tấm biển trong cảnh 3D (viết đúng như ảnh thật) */
  SIGNS: {
    gateWall: {
      ministry: "BỘ GIÁO DỤC VÀ ĐÀO TẠO",
      brand: "UPD",
      brandSub: "University Of Phuong Dong",
      name: "TRƯỜNG ĐẠI HỌC PHƯƠNG ĐÔNG",
      code: "MÃ TRƯỜNG DPD"
    },
    pillarBanner: ["Chào mừng", "Tân", "Sinh viên", "Welcome!"],
    pediment: "ĐẠI HỌC PHƯƠNG ĐÔNG",
    lobbyPlate: "UPD",
    room106Left: ["Phòng 106", "Trung tâm Ngôn ngữ", "Phương Đông"],
    room106Right: ["Room 106", "Phuong Dong", "Language Center"],
    room106Brand: "UPD",
    library: { en: "Library", vi: "Thư viện" },
    rector: { en: "Rector's Office", vi: "Phòng Hiệu trưởng" },
    toYard: { en: "Yard", vi: "Ra sân" },
    toHall: { en: "Hallway", vi: "Ra hành lang" },
    stairsDown: { en: "Down", vi: "Xuống tầng 1" },
    canteenName: "CĂNG TIN · CANTEEN",
    canteenMenu: ["MENU", "Hot chocolate", "Cookies", "Ice cream"],
    parkingP: "P",
    counterNumber: "001",
    ticketMachine: { en: "Take a number", vi: "Lấy số" },
    acSickNote: { en: "Sick leave", vi: "Đang nghỉ ốm" },
    poster: "UPD"
  }
};
