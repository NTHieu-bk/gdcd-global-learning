// ===================================================
//  data.js — Toàn bộ dữ liệu nội dung GDCD
// ===================================================

const APP_DATA = {

  // =================== VĂN HÓA THẾ GIỚI ===================
  cultures: [
    {
      id: 'japan',
      name: 'Nhật Bản',
      continent: 'Châu Á',
      flag: '🇯🇵',
      color: '#e60026',
      bg: 'linear-gradient(135deg, #ffe0e0 0%, #fff5f5 100%)',
      language: 'Tiếng Nhật',
      religion: 'Thần đạo, Phật giáo',
      population: '125 triệu người',
      climate: 'Ôn đới – 4 mùa rõ rệt',
      capital: 'Tokyo',
      race: 'Mongoloid (Đông Á)',
      history: 'Lịch sử hơn 2.000 năm, từ thời kỳ Jomon đến Nhật Bản hiện đại. Trải qua thời đại Samurai, Meiji Duy Tân và phục hồi thần kỳ sau WWII.',
      food: 'Sushi, ramen, tempura, miso',
      customs: 'Cúi chào (お辞儀), lễ hội Hanami, Obon, Gion Matsuri',
      clothing: 'Kimono truyền thống, yukata',
      highlights: ['Núi Phú Sĩ', 'Công nghệ robot tiên tiến', 'Văn hóa anime/manga', 'Trà đạo (Chado)'],
      keywords: ['tôn trọng', 'trật tự', 'kỷ luật', 'hài hòa', 'thiên nhiên'],
      insight: 'Người Nhật coi trọng sự hài hòa tập thể (和 – Wa) và phẩm giá cá nhân. Đây là bài học quan trọng về sự tôn trọng.'
    },
    {
      id: 'kenya',
      name: 'Kenya (Maasai)',
      continent: 'Châu Phi',
      flag: '🇰🇪',
      color: '#006600',
      bg: 'linear-gradient(135deg, #e8f5e0, #fff8e0)',
      language: 'Swahili, tiếng Anh, Maa',
      religion: 'Kitô giáo, tín ngưỡng bản địa',
      population: '55 triệu người',
      climate: 'Nhiệt đới – thảo nguyên savanna',
      capital: 'Nairobi',
      race: 'Negroid (Đông Phi)',
      history: 'Tộc người Maasai là dân tộc bán du mục nổi tiếng ở Kenya/Tanzania, có lịch sử di cư từ phía Bắc vào thế kỷ 15-17.',
      food: 'Nyama choma (thịt nướng), ugali, sukuma wiki, uji',
      customs: 'Nhảy múa Adumu (nhảy cao), lễ Eunoto (thành đinh), chia sẻ cộng đồng',
      clothing: 'Shuka (vải kẻ đỏ), đồ trang sức hạt cườm nhiều màu',
      highlights: ['Savanna bao la', 'Sư tử, voi, tê giác', 'Nhảy Maasai truyền thống', 'Gia súc – tài sản quý'],
      keywords: ['cộng đồng', 'thiên nhiên', 'dũng cảm', 'truyền thống', 'đất đai'],
      insight: 'Người Maasai dạy chúng ta rằng sự giàu có không chỉ đo bằng tiền bạc, mà còn bằng sức mạnh cộng đồng và sự gắn kết với thiên nhiên.'
    },
    {
      id: 'india',
      name: 'Ấn Độ',
      continent: 'Châu Á',
      flag: '🇮🇳',
      color: '#ff8800',
      bg: 'linear-gradient(135deg, #fff3e0, #fce4ec)',
      language: 'Hindi, tiếng Anh + 21 ngôn ngữ chính thức',
      religion: 'Hindu, Hồi giáo, Phật giáo, Sikh, Kỳ Na giáo',
      population: '1.4 tỷ người',
      climate: 'Đa dạng: nhiệt đới, khô hạn, Himalaya tuyết phủ',
      capital: 'New Delhi',
      race: 'Caucasoid-Mongoloid (Nam Á)',
      history: 'Một trong những nền văn minh lâu đời nhất thế giới (Indus Valley ~3000 TCN). Nơi khai sinh Phật giáo, Ấn Độ giáo, toán học, số 0.',
      food: 'Curry, biryani, dosa, samosa, lassi, chai',
      customs: 'Namaste, lễ Diwali, Holi, lễ Durga Puja, múa Bharatanatyam',
      clothing: 'Sari (nữ), dhoti/kurta (nam), turbán Sikh',
      highlights: ['Taj Mahal', 'Sông Hằng linh thiêng', 'Yoga & Thiền', 'Đa ngôn ngữ – đa văn hóa'],
      keywords: ['đa dạng', 'tôn giáo', 'triết học', 'gia đình', 'màu sắc'],
      insight: 'Ấn Độ là "vương quốc của sự đa dạng" – hàng trăm ngôn ngữ, tôn giáo cùng chung sống. Đây là ví dụ sống động nhất về việc tôn trọng sự khác biệt.'
    },
    {
      id: 'brazil',
      name: 'Brazil',
      continent: 'Nam Mỹ',
      flag: '🇧🇷',
      color: '#009c3b',
      bg: 'linear-gradient(135deg, #e8f5e9, #fff9c4)',
      language: 'Tiếng Bồ Đào Nha',
      religion: 'Kitô giáo (Công giáo), Candomblé, Tin Lành',
      population: '215 triệu người',
      climate: 'Nhiệt đới – rừng nhiệt đới Amazon',
      capital: 'Brasília',
      race: 'Hỗn huyết (Mestizo, Afro-Brazilian, da trắng gốc Âu)',
      history: 'Từng là thuộc địa Bồ Đào Nha, độc lập 1822. Dân số là sự pha trộn của người bản địa Tupi, nô lệ châu Phi, và người nhập cư châu Âu.',
      food: 'Churrasco (BBQ), feijoada (đậu đen thịt heo), pão de queijo, açaí',
      customs: 'Carnaval Rio de Janeiro, Samba, bóng đá (futebol), lễ Festa Junina',
      clothing: 'Trang phục Carnaval sặc sỡ, áo bóng đá, caipirinha beach look',
      highlights: ['Rừng nhiệt đới Amazon', 'Thác Iguazu', 'Carnaval huyền thoại', 'Vua bóng đá Pelé'],
      keywords: ['vui vẻ', 'hỗn huyết', 'âm nhạc', 'thiên nhiên', 'cởi mở'],
      insight: 'Brazil là quốc gia hỗn huyết nhất thế giới – nơi văn hóa da đen, da trắng và bản địa hòa quyện thành bản sắc riêng. Đây là minh chứng đẹp về sự đa dạng văn hóa.'
    },
    {
      id: 'norway',
      name: 'Na Uy',
      continent: 'Châu Âu',
      flag: '🇳🇴',
      color: '#ef2b2d',
      bg: 'linear-gradient(135deg, #e8eaf6, #e3f2fd)',
      language: 'Tiếng Na Uy (Bokmål, Nynorsk)',
      religion: 'Kitô giáo Lutheran',
      population: '5.4 triệu người',
      climate: 'Ôn đới/Bắc Cực – tuyết, cực quang',
      capital: 'Oslo',
      race: 'Caucasoid (Bắc Âu – Nordic)',
      history: 'Người Viking huyền thoại (793-1066). Na Uy độc lập 1905, hiện là quốc gia có chỉ số hạnh phúc và phát triển con người cao nhất thế giới.',
      food: 'Cá hồi (laks), brunost (phô mai nâu), lefse, aquavit',
      customs: 'Friluftsliv (sống ngoài trời), lễ 17/5 Quốc khánh, aurora borealis, tắm sauna',
      clothing: 'Bunad (trang phục dân tộc), áo len Nordic, đồ trượt tuyết',
      highlights: ['Fjord hùng vĩ', 'Cực quang Bắc (Aurora Borealis)', 'Nhà giàu nhất thế giới', 'Người Viking'],
      keywords: ['thiên nhiên', 'bình đẳng', 'giàu có', 'thám hiểm', 'bình yên'],
      insight: 'Na Uy cho thấy phúc lợi xã hội tốt, bình đẳng giới và hòa hợp cộng đồng là nền tảng của hạnh phúc quốc gia.'
    },
    {
      id: 'vietnam-minority',
      name: 'Dân tộc thiểu số Việt Nam',
      continent: 'Châu Á',
      flag: '🇻🇳',
      color: '#da251d',
      bg: 'linear-gradient(135deg, #fff3e0, #ffebee)',
      language: '54 ngôn ngữ dân tộc + Tiếng Việt',
      religion: 'Tín ngưỡng bản địa, Phật giáo, Công giáo',
      population: '14 triệu người (53 dân tộc thiểu số)',
      climate: 'Đa dạng: nhiệt đới, núi cao, Tây Nguyên',
      capital: 'Hà Nội',
      race: 'Mongoloid (nhiều nhánh: Tày-Thái, Mon-Khmer, Hmong-Dao)',
      history: 'Việt Nam có 54 dân tộc anh em. Người Kinh chiếm 86%, còn lại là 53 dân tộc thiểu số sống chủ yếu ở miền núi và Tây Nguyên.',
      food: "Thắng cố (H'Mông), bánh chưng (Tày), cơm lam, rượu cần",
      customs: "Lễ hội Gầu Tào (H'Mông), Cồng chiêng Tây Nguyên (UNESCO), Lồng Tồng (Tày)",
      clothing: "Váy thổ cẩm H'Mông, áo chàm Tày, trang phục hoa văn Dao đỏ",
      highlights: ['Cồng chiêng Tây Nguyên (Di sản UNESCO)', 'Chợ tình Sa Pa', 'Nhà sàn truyền thống', 'Thổ cẩm sặc sỡ'],
      keywords: ['đoàn kết', 'đa dạng', 'bản sắc', 'đại gia đình', '54 dân tộc'],
      insight: 'Ngay tại Việt Nam, sự đa dạng dân tộc là kho báu văn hóa vô giá. Tôn trọng và bảo tồn bản sắc 54 dân tộc là trách nhiệm của mỗi công dân.'
    },
    {
      id: 'egypt',
      name: 'Ai Cập',
      continent: 'Châu Phi',
      flag: '🇪🇬',
      color: '#c8102e',
      bg: 'linear-gradient(135deg, #fff8e1, #fce4ec)',
      language: 'Tiếng Ả Rập',
      religion: 'Hồi giáo Sunni (90%), Kitô giáo Coptic',
      population: '105 triệu người',
      climate: 'Sa mạc – nóng khô, ven sông Nile trù phú',
      capital: 'Cairo',
      race: 'Caucasoid-Negroid (Bắc Phi)',
      history: 'Nền văn minh lâu đời nhất thế giới (~3100 TCN). Kim tự tháp, chữ tượng hình Hieroglyph, Pharaoh, thư viện Alexandria.',
      food: 'Koshari, ful medames, ta\'amiya (falafel), kofta, baklava',
      customs: 'Lễ Ramadan, lễ Eid, chợ Khan el-Khalili, múa bụng, thuyền felucca trên sông Nile',
      clothing: 'Galabiyya (áo choàng dài), hijab/niqab, phụ nữ đô thị: trang phục hiện đại',
      highlights: ['Kim tự tháp Giza', 'Sông Nile – nôi văn minh', 'Sphinx bí ẩn', 'Tutankhamun'],
      keywords: ['lịch sử', 'huyền bí', 'tôn giáo', 'văn minh', 'sa mạc'],
      insight: 'Ai Cập nhắc chúng ta rằng mọi nền văn minh đều có giá trị lịch sử riêng, và tôn trọng quá khứ là cách để hiểu hiện tại.'
    },
    {
      id: 'mexico',
      name: 'Mexico',
      continent: 'Bắc Mỹ',
      flag: '🇲🇽',
      color: '#006847',
      bg: 'linear-gradient(135deg, #e8f5e9, #fff3e0)',
      language: 'Tiếng Tây Ban Nha + 68 ngôn ngữ bản địa',
      religion: 'Kitô giáo Công giáo, tín ngưỡng bản địa Aztec/Maya',
      population: '130 triệu người',
      climate: 'Đa dạng: sa mạc Baja, nhiệt đới Yucatán, núi cao',
      capital: 'Mexico City',
      race: 'Mestizo (hỗn huyết Tây Ban Nha + bản địa) 60%, bản địa Amerindian 30%',
      history: 'Nơi tồn tại văn minh Maya và Aztec rực rỡ. Bị Tây Ban Nha chinh phục 1521, độc lập 1821. Hỗn huyết tạo nên bản sắc độc đáo.',
      food: 'Tacos, enchiladas, guacamole, mole, tamales, churros',
      customs: 'Día de los Muertos (Lễ người chết), Cinco de Mayo, mariachi, lucha libre',
      clothing: 'Charro (nam), China Poblana (nữ), sombrero, huipil bản địa',
      highlights: ['Kim tự tháp Maya Chichen Itza', 'Lễ Người Chết (UNESCO)', 'Ẩm thực (UNESCO)', 'Tequila & mariachi'],
      keywords: ['sống động', 'gia đình', 'di sản', 'màu sắc', 'lễ hội'],
      insight: 'Mexico dạy chúng ta rằng cái chết không đáng sợ nếu ta sống trọn vẹn, và truyền thống của tổ tiên là di sản thiêng liêng cần gìn giữ.'
    },
    {
      id: 'china',
      name: 'Trung Quốc',
      continent: 'Châu Á',
      flag: '🇨🇳',
      color: '#de2910',
      bg: 'linear-gradient(135deg, #ffebee, #fff8e1)',
      language: 'Tiếng Phổ thông (Mandarin) + 300 phương ngữ',
      religion: 'Phật giáo, Đạo giáo, Khổng giáo',
      population: '1.4 tỷ người',
      climate: 'Đa dạng: sa mạc Gobi, đồng bằng, nhiệt đới Hải Nam',
      capital: 'Bắc Kinh',
      race: 'Mongoloid (Hán chiếm 92% + 55 dân tộc thiểu số)',
      history: 'Một trong bốn nền văn minh cổ đại lớn nhất. Phát minh ra giấy, thuốc súng, la bàn, in ấn (Tứ đại phát minh).',
      food: 'Dim sum, Bắc Kinh duck, hotpot (lẩu), dim sum, mì bò',
      customs: 'Tết Nguyên Đán, lễ Trung Thu, Thư pháp, Kung Fu, Trà đạo',
      clothing: 'Cheongsam/Qipao (nữ), Tang suit (nam), Hanfu truyền thống',
      highlights: ['Vạn Lý Trường Thành', 'Tử Cấm Thành', 'Gấu trúc', 'Lễ pháo hoa'],
      keywords: ['hài hòa', 'gia đình', 'truyền thống', 'kỷ luật', 'lịch sử'],
      insight: 'Trung Quốc – quốc gia 56 dân tộc – cho thấy sự thống nhất trong đa dạng là sức mạnh của một quốc gia vĩ đại.'
    },
    {
      id: 'ghana',
      name: 'Ghana',
      continent: 'Châu Phi',
      flag: '🇬🇭',
      color: '#006b3f',
      bg: 'linear-gradient(135deg, #fff8e1, #f3e5f5)',
      language: 'Tiếng Anh + Akan, Ewe, Ga-Dangme',
      religion: 'Kitô giáo 71%, Hồi giáo 18%, tín ngưỡng bản địa',
      population: '33 triệu người',
      climate: 'Nhiệt đới – rừng xanh tươi và đồng cỏ',
      capital: 'Accra',
      race: 'Negroid (Tây Phi) – Akan, Mole-Dagbon, Ewe',
      history: 'Tên Ghana bắt nguồn từ Đế chế Ghana cổ đại hùng mạnh. Là quốc gia châu Phi hạ Sahara đầu tiên giành độc lập (1957) dưới sự lãnh đạo của Kwame Nkrumah.',
      food: 'Jollof rice, fufu, kenkey, waakye, kelewele',
      customs: 'Lễ hội Homowo, múa Kpanlogo, vải Kente (biểu tượng hoàng gia)',
      clothing: 'Kente cloth (vải dệt thủ công sặc sỡ), dashiki',
      highlights: ['Vải Kente (Di sản UNESCO)', 'Hospitality (Akwaaba)', 'Cacao & vàng', 'Tinh thần Pan-Africanism'],
      keywords: ['cộng đồng', 'nghệ thuật', 'tinh thần', 'chia sẻ', 'niềm vui'],
      insight: '"Akwaaba" – Chào mừng bạn! Người Ghana nổi tiếng với sự hiếu khách vô biên, nhắc nhở chúng ta rằng cởi mở với người khác là giá trị đẹp nhất.'
    },
    {
      id: 'peru',
      name: 'Peru (Inca)',
      continent: 'Nam Mỹ',
      flag: '🇵🇪',
      color: '#d91023',
      bg: 'linear-gradient(135deg, #ffecb3, #e8f5e9)',
      language: 'Tiếng Tây Ban Nha, Quechua, Aymara',
      religion: 'Kitô giáo Công giáo + tín ngưỡng Inca Pachamama',
      population: '33 triệu người',
      climate: 'Đa dạng: sa mạc ven biển, Andes hùng vĩ, Amazon nhiệt đới',
      capital: 'Lima',
      race: 'Amerindian (Quechua, Aymara) 45%, Mestizo 37%, da trắng 15%',
      history: 'Đế chế Inca (1400-1533) là đế chế lớn nhất châu Mỹ tiền Columbus. Machu Picchu là kỳ quan thế giới.',
      food: 'Ceviche, lomo saltado, pisco sour, causa, anticucho',
      customs: 'Inti Raymi (lễ Mặt Trời), dệt thổ cẩm Andean, thổi kèn quena',
      clothing: 'Trang phục Andean sặc sỡ, mũ chullo, poncho llama',
      highlights: ['Machu Picchu (Kỳ quan thế giới)', 'Đế chế Inca', 'Hồ Titicaca', 'Đường thẳng Nazca bí ẩn'],
      keywords: ['bí ẩn', 'thiên nhiên', 'tổ tiên', 'núi cao', 'kiến trúc'],
      insight: 'Người Inca xây Machu Picchu trên độ cao 2.430m mà không có máy móc hiện đại. Di sản phi thường này dạy chúng ta kính trọng trí tuệ của người xưa.'
    },
    {
      id: 'thailand',
      name: 'Thái Lan',
      continent: 'Châu Á',
      flag: '🇹🇭',
      color: '#a51931',
      bg: 'linear-gradient(135deg, #fff9c4, #e8f5e9)',
      language: 'Tiếng Thái',
      religion: 'Phật giáo Theravada (95%)',
      population: '70 triệu người',
      climate: 'Nhiệt đới – mùa mưa, mùa khô, bờ biển dài',
      capital: 'Bangkok',
      race: 'Mongoloid (Tai, Khmer, Malay, Hoa)',
      history: 'Vương quốc Sukhothai (1238) – nhà nước Thái đầu tiên. Là quốc gia Đông Nam Á duy nhất không bị thực dân hóa.',
      food: 'Pad Thai, Tom Yum, Som Tam, Mango Sticky Rice, Muay Thai boxing?',
      customs: 'Lễ Songkran (té nước), Loi Krathong, Wai (chắp tay chào), múa Khon',
      clothing: 'Áo Sinh (nữ), Phasin, trang phục hoàng gia thêu vàng',
      highlights: ['Chùa Vàng Wat Pho', 'Lễ hội té nước Songkran', 'Muay Thai', 'Phật giáo hiền hòa'],
      keywords: ['nụ cười', 'Phật giáo', 'hòa bình', 'nghi lễ', 'ẩm thực'],
      insight: 'Thái Lan – "Đất nước của những nụ cười" – dạy chúng ta rằng sự thân thiện và lòng hiếu khách có thể xóa nhòa mọi rào cản văn hóa.'
    }
  ],

  // =================== CÂU HỎI TRẮC NGHIỆM ===================
  quizQuestions: [
    {
      id: 1,
      text: 'Theo Chương trình GDCD 2018, "tôn trọng sự đa dạng của các dân tộc" thuộc phẩm chất nào của người học?',
      options: ['Yêu nước', 'Nhân ái', 'Trách nhiệm', 'Chăm chỉ'],
      correct: 1,
      explanation: 'Tôn trọng sự đa dạng văn hóa thể hiện phẩm chất Nhân ái – yêu thương và tôn trọng con người, không phân biệt nguồn gốc.'
    },
    {
      id: 2,
      text: 'Tôn giáo nào có số tín đồ đông nhất thế giới?',
      options: ['Hồi giáo', 'Kitô giáo', 'Phật giáo', 'Ấn Độ giáo'],
      correct: 1,
      explanation: 'Kitô giáo (bao gồm Công giáo, Tin Lành, Chính Thống giáo) có khoảng 2.4 tỷ tín đồ – đông nhất thế giới.'
    },
    {
      id: 3,
      text: 'Việt Nam có bao nhiêu dân tộc được công nhận chính thức?',
      options: ['36 dân tộc', '46 dân tộc', '54 dân tộc', '64 dân tộc'],
      correct: 2,
      explanation: 'Việt Nam có 54 dân tộc chính thức, trong đó người Kinh chiếm khoảng 86% dân số, còn lại là 53 dân tộc thiểu số.'
    },
    {
      id: 4,
      text: 'Cồng chiêng Tây Nguyên của Việt Nam được UNESCO công nhận là:',
      options: ['Di sản Thiên nhiên Thế giới', 'Di sản Văn hóa Phi vật thể', 'Kỷ lục Guinness', 'Di tích Lịch sử'],
      correct: 1,
      explanation: 'Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận là Di sản Văn hóa Phi vật thể của nhân loại năm 2005.'
    },
    {
      id: 5,
      text: '"Ngày Quốc tế về Đa dạng Văn hóa vì Đối thoại và Phát triển" được tổ chức vào ngày nào?',
      options: ['21 tháng 2', '21 tháng 5', '16 tháng 9', '10 tháng 12'],
      correct: 1,
      explanation: 'Ngày 21/5 là Ngày Thế giới về Đa dạng Văn hóa do UNESCO thiết lập, kỷ niệm Tuyên ngôn thế giới về Đa dạng Văn hóa năm 2001.'
    },
    {
      id: 6,
      text: 'Hành vi nào sau đây KHÔNG thể hiện sự tôn trọng đa dạng văn hóa?',
      options: [
        'Tìm hiểu phong tục tập quán của các dân tộc khác',
        'Chế giễu trang phục truyền thống của dân tộc thiểu số',
        'Tham gia lễ hội văn hóa của các dân tộc',
        'Học các câu chào hỏi cơ bản của ngôn ngữ khác'
      ],
      correct: 1,
      explanation: 'Chế giễu trang phục truyền thống là hành vi thiếu tôn trọng, vi phạm quyền bản sắc văn hóa và phẩm giá con người.'
    },
    {
      id: 7,
      text: 'Nguyên tắc nào là nền tảng của Giáo dục Công dân Toàn cầu (GCED)?',
      options: [
        'Mỗi quốc gia nên có văn hóa riêng biệt, tách biệt',
        'Tất cả mọi người đều có giá trị và quyền bình đẳng',
        'Văn hóa phương Tây là chuẩn mực toàn cầu',
        'Chỉ có các nước phát triển mới có đóng góp văn hóa'
      ],
      correct: 1,
      explanation: 'GCED dựa trên nguyên tắc nhân quyền phổ quát: mọi người đều có phẩm giá, quyền và giá trị bình đẳng, bất kể nguồn gốc.'
    },
    {
      id: 8,
      text: 'Sushi, kimono và nghi lễ cúi chào là nét văn hóa đặc trưng của:',
      options: ['Trung Quốc', 'Hàn Quốc', 'Nhật Bản', 'Thái Lan'],
      correct: 2,
      explanation: 'Sushi, kimono và cúi chào (お辞儀 - ojigi) là những biểu tượng văn hóa đặc trưng, gắn liền với Nhật Bản.'
    },
    {
      id: 9,
      text: 'Đâu là biểu hiện của "định kiến văn hóa" (cultural bias)?',
      options: [
        'Học hỏi về văn hóa khác với tâm thế cởi mở',
        'Cho rằng phong tục của dân tộc mình là đúng nhất, dân tộc khác là kỳ lạ',
        'Tham quan bảo tàng văn hóa dân tộc',
        'Kết bạn với người từ nền văn hóa khác'
      ],
      correct: 1,
      explanation: 'Định kiến văn hóa (cultural bias) là xu hướng đánh giá các nền văn hóa khác dựa trên tiêu chuẩn của văn hóa mình, coi văn hóa mình là "bình thường" và của người khác là "lạ lẫm".'
    },
    {
      id: 10,
      text: 'Điều ước quốc tế nào bảo vệ quyền của các dân tộc thiểu số về ngôn ngữ và văn hóa?',
      options: [
        'Tuyên ngôn Toàn cầu về Nhân quyền (UDHR)',
        'Hiệp ước Paris',
        'Hiến chương Đại Tây Dương',
        'Hiệp ước Westphalia'
      ],
      correct: 0,
      explanation: 'Tuyên ngôn Toàn cầu về Nhân quyền (UDHR, 1948) – đặc biệt Điều 27 – bảo vệ quyền tham gia vào đời sống văn hóa của cộng đồng.'
    },
    {
      id: 11,
      text: 'Lễ hội "Día de los Muertos" (Ngày của Người Chết) là truyền thống của quốc gia nào?',
      options: ['Tây Ban Nha', 'Brazil', 'Mexico', 'Colombia'],
      correct: 2,
      explanation: 'Día de los Muertos là lễ hội truyền thống của Mexico, kết hợp giữa tín ngưỡng Aztec cổ đại và Công giáo. Được UNESCO công nhận là Di sản phi vật thể.'
    },
    {
      id: 12,
      text: 'Theo Luật Giáo dục 2019 của Việt Nam, giáo dục nhằm phát triển phẩm chất nào sau đây?',
      options: [
        'Yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm',
        'Thông minh, sáng tạo, năng động, quyết đoán, hiệu quả',
        'Tuân thủ, phục tùng, kỷ luật, trật tự, ổn định',
        'Cạnh tranh, vươn lên, thành công, giàu có, nổi tiếng'
      ],
      correct: 0,
      explanation: 'Chương trình Giáo dục phổ thông 2018 xác định 5 phẩm chất cần hình thành: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm.'
    },
    {
      id: 13,
      text: 'Khái niệm "Công dân toàn cầu" (Global Citizen) có nghĩa là:',
      options: [
        'Người có hộ chiếu của nhiều nước',
        'Người ý thức về trách nhiệm với cộng đồng toàn cầu, tôn trọng đa dạng',
        'Người sống ở nhiều quốc gia khác nhau',
        'Người nói được nhiều thứ tiếng'
      ],
      correct: 1,
      explanation: 'Công dân toàn cầu là người ý thức về vị trí của mình trong thế giới rộng lớn, tôn trọng sự đa dạng và có trách nhiệm với các vấn đề toàn cầu.'
    },
    {
      id: 14,
      text: 'Dân tộc Maasai ở Kenya nổi tiếng với điều gì?',
      options: [
        'Nghề làm đồng hồ truyền thống',
        'Điệu nhảy Adumu nhảy cao và trang phục shuka đỏ',
        'Nền ẩm thực phức tạp với hàng nghìn món',
        'Kỹ thuật đóng thuyền bè đặc biệt'
      ],
      correct: 1,
      explanation: 'Người Maasai nổi tiếng với điệu nhảy Adumu (nhảy thẳng lên cao), trang phục shuka (vải kẻ đỏ) và vòng hạt cườm màu sắc.'
    },
    {
      id: 15,
      text: 'Hành động nào thể hiện tốt nhất tinh thần "tôn trọng sự đa dạng dân tộc" trong trường học?',
      options: [
        'Không chú ý đến bạn bè dân tộc thiểu số',
        'Trêu chọc tên gọi hay trang phục khác lạ của bạn',
        'Chào đón và tìm hiểu về văn hóa của bạn học mới từ dân tộc khác',
        'Yêu cầu bạn phải ăn mặc và sinh hoạt giống mình'
      ],
      correct: 2,
      explanation: 'Tôn trọng đa dạng thể hiện qua việc cởi mở chào đón, tìm hiểu và trân trọng sự khác biệt của người khác, không phán xét hay ép buộc đồng hóa.'
    }
  ],

  // =================== FLASHCARDS ===================
  flashcards: [
    {
      front: 'Đa dạng văn hóa (Cultural Diversity) là gì?',
      back: 'Là sự tồn tại của nhiều nền văn hóa, ngôn ngữ, phong tục, truyền thống khác nhau trong một cộng đồng hoặc trên thế giới. UNESCO coi đây là "di sản chung của nhân loại".'
    },
    {
      front: 'Công dân toàn cầu (Global Citizen) là gì?',
      back: 'Là người ý thức về vị trí của mình trong cộng đồng thế giới, tôn trọng sự đa dạng văn hóa, có trách nhiệm với các vấn đề toàn cầu và hành động vì lợi ích chung của nhân loại.'
    },
    {
      front: 'Việt Nam có bao nhiêu dân tộc?',
      back: '54 dân tộc. Người Kinh chiếm ~86% dân số. 53 dân tộc thiểu số còn lại sống chủ yếu ở vùng núi phía Bắc, Tây Nguyên và miền Nam. Mỗi dân tộc có tiếng nói, phong tục và bản sắc riêng.'
    },
    {
      front: 'Kỳ thị chủng tộc (Racism) là gì và tại sao phải chống lại?',
      back: 'Kỳ thị chủng tộc là thái độ hay hành vi phân biệt, xúc phạm người khác dựa trên chủng tộc, màu da, nguồn gốc dân tộc. Đây là vi phạm nhân quyền nghiêm trọng và là nguyên nhân của bạo lực, bất công xã hội.'
    },
    {
      front: 'GCED là viết tắt của gì và có ý nghĩa gì?',
      back: 'GCED = Global Citizenship Education (Giáo dục Công dân Toàn cầu). Là chương trình của UNESCO giúp học sinh phát triển kiến thức, kỹ năng và thái độ để trở thành công dân có trách nhiệm với thế giới.'
    },
    {
      front: 'Ngày 21/5 hằng năm là ngày gì?',
      back: 'Ngày Thế giới về Đa dạng Văn hóa vì Đối thoại và Phát triển (World Day for Cultural Diversity for Dialogue and Development), do UNESCO thiết lập sau Tuyên ngôn thế giới về Đa dạng Văn hóa năm 2001.'
    },
    {
      front: '5 phẩm chất cốt lõi theo Chương trình GDPT 2018?',
      back: '① Yêu nước\n② Nhân ái\n③ Chăm chỉ\n④ Trung thực\n⑤ Trách nhiệm\n\nTôn trọng sự đa dạng dân tộc thể hiện rõ nét nhất phẩm chất NHÂN ÁI và TRÁCH NHIỆM.'
    },
    {
      front: 'Định kiến văn hóa (Cultural Bias) là gì?',
      back: 'Là xu hướng đánh giá các nền văn hóa khác dựa trên tiêu chuẩn của văn hóa mình, thường dẫn đến hiểu lầm và kỳ thị. Khắc phục bằng cách: học hỏi, lắng nghe, đặt mình vào vị trí người khác.'
    },
    {
      front: 'Cồng chiêng Tây Nguyên – Di sản gì của UNESCO?',
      back: 'Di sản Văn hóa Phi vật thể của nhân loại (2005). Là không gian văn hóa đặc sắc của các dân tộc Tây Nguyên: Bahnar, Ê-đê, Jarai, M\'nông, Mạ..., gắn liền với nghi lễ vòng đời và thiên nhiên.'
    },
    {
      front: 'Thái độ đúng đắn khi gặp người từ nền văn hóa khác?',
      back: 'Áp dụng nguyên tắc 3T:\n① TÒ MÒ tích cực (hỏi han, tìm hiểu)\n② TÔN TRỌNG (không chế giễu, không phán xét)\n③ TRÂN TRỌNG (nhìn nhận giá trị độc đáo của họ)'
    }
  ],

  // =================== TÌNH HUỐNG AI ===================
  situations: [
    'Trong lớp em có một bạn học sinh mới chuyển đến từ vùng miền núi, thuộc dân tộc H\'Mông. Bạn ấy mặc trang phục thổ cẩm đầy màu sắc đến trường và bị một số bạn trêu chọc, gọi là "quê mùa". Em sẽ làm gì?',
    'Trong giờ ăn trưa, em thấy một nhóm bạn không cho bạn Fatima (người Hồi giáo) ngồi cùng vì bạn ấy không ăn thịt heo và cầu nguyện trước bữa ăn. Em sẽ xử lý như thế nào?',
    'Lớp em đang chuẩn bị tiết mục văn nghệ. Một bạn đề xuất nhạo lại giọng nói của người vùng khác để gây cười. Em có đồng ý không? Em sẽ nói gì?',
    'Nhóm học tập của em có một bạn là người Campuchia mới sang Việt Nam học. Bạn ấy tiếng Việt chưa thạo và hay bị bỏ rơi trong các buổi thảo luận nhóm. Em sẽ làm gì?',
    'Em đọc được một bình luận trên mạng xã hội chế giễu văn hóa của một dân tộc thiểu số ở Việt Nam. Bình luận đó có nhiều lượt thích. Em có hành động gì không?',
    'Bố mẹ em không cho em chơi với bạn hàng xóm vì bạn ấy thuộc dân tộc khác và có phong tục ăn thức ăn mà gia đình em không quen. Em cảm thấy thế nào và sẽ nói gì với bố mẹ?',
    'Lớp em tổ chức "Ngày hội văn hóa thế giới". Em được phân công tìm hiểu về văn hóa Nigeria nhưng em không biết gì về đất nước này và có thành kiến "châu Phi đói nghèo, lạc hậu". Em sẽ bắt đầu như thế nào?'
  ],

  // =================== GIÁO ÁN ===================
  lessonPlan: {
    title: 'Tôn trọng sự đa dạng của các dân tộc',
    subject: 'Giáo dục Công dân – Lớp 8',
    duration: '4 tiết (180 phút)',
    standards: ['GDCD 8.1.4', 'GCED – Học sinh biết tôn trọng sự đa dạng văn hóa'],
    objectives: {
      knowledge: [
        'Nêu được khái niệm về sự đa dạng của các dân tộc trên thế giới',
        'Trình bày được biểu hiện của sự đa dạng văn hóa (ngôn ngữ, tôn giáo, phong tục, nghệ thuật)',
        'Giải thích được tầm quan trọng của việc tôn trọng đa dạng văn hóa trong thế giới hội nhập'
      ],
      skills: [
        'Nhận biết và phân biệt được các biểu hiện tôn trọng/không tôn trọng đa dạng văn hóa',
        'Xử lý tình huống thực tiễn liên quan đến sự khác biệt văn hóa một cách phù hợp',
        'Sử dụng công cụ AI để tìm hiểu về các nền văn hóa khác nhau'
      ],
      attitude: [
        'Có thái độ tôn trọng, cởi mở và tò mò tích cực với sự khác biệt văn hóa',
        'Phê phán các hành vi kỳ thị, phân biệt chủng tộc và văn hóa',
        'Tự hào về bản sắc văn hóa Việt Nam trong bối cảnh toàn cầu'
      ]
    },
    lessons: [
      {
        num: 1,
        title: 'Khám phá sự đa dạng dân tộc thế giới',
        time: '45 phút',
        activities: [
          { name: 'Khởi động', time: '7 phút', desc: 'GV chiếu hình ảnh 10 trang phục truyền thống từ 10 quốc gia. HS đoán tên quốc gia.' },
          { name: 'Hình thành kiến thức', time: '20 phút', desc: 'Học sinh khám phá "Bản đồ Văn hóa Thế giới" trên web. Chia nhóm mỗi nhóm 1 châu lục.' },
          { name: 'Luyện tập', time: '13 phút', desc: 'Nhóm trình bày 3 điểm nổi bật về văn hóa châu lục được phân công. Các nhóm đặt câu hỏi lẫn nhau.' },
          { name: 'Đánh giá & Dặn dò', time: '5 phút', desc: 'HS ghi Exit Ticket: "1 điều mới nhất em học được hôm nay về sự đa dạng dân tộc".' }
        ],
        globalIntegration: 'HS khám phá Bản đồ Văn hóa online, so sánh phong tục của các dân tộc trên thế giới với văn hóa Việt Nam.'
      },
      {
        num: 2,
        title: 'Vì sao phải tôn trọng sự đa dạng?',
        time: '45 phút',
        activities: [
          { name: 'Khởi động', time: '5 phút', desc: 'Xem video ngắn về kỳ thị văn hóa (trẻ em bị trêu chọc về trang phục dân tộc).' },
          { name: 'Thảo luận nhóm', time: '15 phút', desc: 'Nhóm thảo luận: "Điều gì xảy ra khi chúng ta KHÔNG tôn trọng sự đa dạng?" và ngược lại.' },
          { name: 'AI Tình huống', time: '18 phút', desc: 'HS dùng module AI Tình huống trên web. AI sinh tình huống → HS nhập cách xử lý → AI feedback.' },
          { name: 'Tổng kết', time: '7 phút', desc: 'GV tổng kết 3 lý do tôn trọng đa dạng: ① Quyền con người ② Lợi ích toàn cầu ③ Làm giàu bản thân.' }
        ],
        globalIntegration: 'Liên hệ Tuyên ngôn Nhân quyền LHQ Điều 27: quyền tham gia đời sống văn hóa. Kết nối với SDG 10 (Giảm bất bình đẳng).'
      },
      {
        num: 3,
        title: 'Các biểu hiện và cách thực hành tôn trọng',
        time: '45 phút',
        activities: [
          { name: 'AI Roleplay', time: '20 phút', desc: 'HS chat với "Người bạn AI" từ 1 nền văn hóa cụ thể. Nhiệm vụ: đặt tối thiểu 5 câu hỏi tìm hiểu văn hóa của họ.' },
          { name: 'Phân tích hành vi', time: '15 phút', desc: 'GV đưa 6 tình huống, HS phân loại: hành vi tôn trọng / không tôn trọng / chưa rõ.' },
          { name: 'Cam kết hành động', time: '10 phút', desc: 'HS viết "Cam kết 3 hành động tôn trọng đa dạng" trong tuần tới. Dán lên bảng lớp.' }
        ],
        globalIntegration: 'HS trao đổi qua AI với "học sinh" từ văn hóa khác – mô phỏng kết nối toàn cầu thực sự.'
      },
      {
        num: 4,
        title: 'Kiểm tra, đánh giá và chia sẻ',
        time: '45 phút',
        activities: [
          { name: 'Ôn tập nhanh', time: '10 phút', desc: 'GV dùng tính năng "Tạo đề AI" tạo 10 câu trắc nghiệm. HS làm bài trực tiếp trên web.' },
          { name: 'Tự luận AI chấm', time: '15 phút', desc: 'HS trả lời câu hỏi mở: "Tại sao em cần tôn trọng bạn học từ dân tộc/văn hóa khác?". AI chấm sơ bộ, GV duyệt.' },
          { name: 'Chia sẻ & Phản hồi', time: '12 phút', desc: 'HS đăng lên Forum: 1 điều ấn tượng nhất trong chủ đề. GV và HS cùng comment.' },
          { name: 'Tổng kết & Trao giải', time: '8 phút', desc: 'GV công bố điểm, trao "Huy hiệu Công dân Toàn cầu" cho HS xuất sắc.' }
        ],
        globalIntegration: 'Kết nối với phong trào #GlobalCitizens. HS hiểu rằng mình là một phần của cộng đồng thế giới 8 tỷ người đa dạng.'
      }
    ]
  }
};

// Export để dùng ở các file khác
if (typeof module !== 'undefined') module.exports = APP_DATA;
