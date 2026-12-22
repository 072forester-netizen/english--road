/* Nội dung học. Mỗi dòng là một mục, các cột cách nhau bằng dấu |
   words: từ | loại | phiên âm Mỹ | nghĩa | chú ý khi đọc | âm tiết (IN HOA = nhấn) | câu ví dụ | nghĩa câu
   gram:  mẫu | khi nào dùng | ví dụ | nghĩa
   quiz:  câu có ___ | đáp án đúng/sai/sai | cách dùng và khi nào dùng
   talk:  A hoặc B | câu | nghĩa
   reply: câu nghe được | câu đáp đúng/sai/sai | giải thích
   pairs: từ 1 | phiên âm | từ 2 | phiên âm */
const TOPICS = [
{ vi:'Giới thiệu bản thân', en:'About me', g:'To be và hiện tại đơn',
words:`name|dt|neɪm|tên|ngậm môi ở m cuối||My name is Nam.|Tên tôi là Nam.
age|dt|eɪdʒ|tuổi|bật nhẹ dʒ ở cuối||We are the same age.|Chúng tôi bằng tuổi nhau.
hometown|dt|ˈhoʊmtaʊn|quê hương|nhấn âm đầu, đọc rõ m|HOME·town|My hometown is very quiet.|Quê tôi rất yên tĩnh.
country|dt|ˈkʌntri|đất nước|ou đọc là ʌ|COUN·try|Vietnam is a beautiful country.|Việt Nam là một đất nước đẹp.
student|dt|ˈstuːdnt|học sinh, sinh viên|không chèn ơ giữa s và t|STU·dent|I am a new student here.|Tôi là sinh viên mới ở đây.
job|dt|dʒɑːb|công việc|mở miệng rộng, giữ b cuối||She has a good job.|Cô ấy có công việc tốt.
hobby|dt|ˈhɑːbi|sở thích|nhấn âm đầu|HOB·by|My hobby is playing pool.|Sở thích của tôi là chơi bi-a.
live|đt|lɪv|sống|âm ngắn, khác leave||I live in Taiwan now.|Bây giờ tôi sống ở Đài Loan.
speak|đt|spiːk|nói|kéo dài iː||Do you speak English?|Bạn có nói tiếng Anh không?
friendly|tt|ˈfrendli|thân thiện|đọc liền fr|FRIEND·ly|My teacher is very friendly.|Giáo viên của tôi rất thân thiện.
first name|dt|ˈfɜːrst neɪm|tên riêng|đọc đủ st trước n|FIRST·name|My first name is Nam.|Tên riêng của tôi là Nam.
last name|dt|ˈlæst neɪm|họ|æ mở rộng|LAST·name|How do you spell your last name?|Họ của bạn đánh vần thế nào?
birthday|dt|ˈbɜːrθdeɪ|sinh nhật|th không rung, lưỡi giữa răng|BIRTH·day|My birthday is in June.|Sinh nhật tôi vào tháng Sáu.
address|dt|ˈædres|địa chỉ|cũng có người nhấn âm hai|AD·dress|Please write your address here.|Hãy viết địa chỉ của bạn ở đây.
phone number|dt|ˈfoʊn nʌmbər|số điện thoại|nhấn vào phone|PHONE·num·ber|What's your phone number?|Số điện thoại của bạn là gì?
language|dt|ˈlæŋɡwɪdʒ|ngôn ngữ|gu đọc là ɡw|LAN·guage|I speak three languages.|Tôi nói được ba ngôn ngữ.
introduce|đt|ˌɪntrəˈduːs|giới thiệu|nhấn âm ba|in·tro·DUCE|Let me introduce myself.|Để tôi tự giới thiệu.
single|tt|ˈsɪŋɡl|độc thân|ng rồi bật nhẹ ɡ|SIN·gle|He is still single.|Anh ấy vẫn độc thân.
shy|tt|ʃaɪ|nhút nhát|bắt đầu bằng ʃ||I'm a little shy.|Tôi hơi nhút nhát.
favorite|tt|ˈfeɪvərɪt|yêu thích nhất|nói nhanh còn 2 âm tiết|FA·vor·ite|What's your favorite sport?|Môn thể thao bạn thích nhất là gì?`,
gram:`S + am/is/are + danh từ, tính từ|Khi nói ai là gì, thế nào, đến từ đâu.|I am a student.|Tôi là sinh viên.
S + V(s/es)|Khi nói thói quen hoặc sự thật. He, she, it thì động từ thêm s hoặc es.|She lives in Taiwan.|Cô ấy sống ở Đài Loan.
S + do/does + not + V|Khi phủ định một thói quen hoặc sự thật. Động từ trở về nguyên mẫu.|He does not work here.|Anh ấy không làm ở đây.
Do/Does + S + V?|Khi hỏi câu trả lời là yes hoặc no.|Do you speak English?|Bạn có nói tiếng Anh không?`,
bad:'I am live in Taiwan.|I live in Taiwan.|Đã có động từ live thì không dùng thêm am.',
quiz:`I ___ from Vietnam.|am/is/are|Dùng to be để nói mình đến từ đâu. I luôn đi với am.
My brother ___ in a factory.|works/work/working|Nói việc thường ngày thì dùng hiện tại đơn. My brother là ngôi he nên thêm s.
They ___ like coffee.|don't/doesn't/aren't|Phủ định động từ thường ở hiện tại đơn: they, we, you, I dùng don't.
___ she speak English?|Does/Do/Is|Hỏi về khả năng, thói quen với động từ thường: she dùng Does, động từ giữ nguyên.
We ___ students.|are/is/am|Dùng to be trước danh từ chỉ nghề, thân phận. We đi với are.
He doesn't ___ here.|live/lives/living|Sau doesn't động từ về nguyên mẫu, vì s đã nằm trong does.`,
talk:`A|Hi, what's your name?|Chào, bạn tên gì?
B|I'm Nam. Nice to meet you.|Mình là Nam. Rất vui được gặp bạn.
A|Nice to meet you too. Where are you from?|Mình cũng vậy. Bạn đến từ đâu?
B|I'm from Vietnam, but I live in Taiwan.|Mình đến từ Việt Nam nhưng sống ở Đài Loan.
A|What do you do?|Bạn làm nghề gì?
B|I'm a student, and I work in a factory.|Mình là sinh viên và làm ở nhà máy.`,
reply:`What do you do?|I'm a student./I'm fine, thanks./I'm from Vietnam.|What do you do? dùng để hỏi nghề nghiệp, không phải hỏi đang làm gì.
Nice to meet you.|Nice to meet you too./Yes, I am./See you tomorrow.|Lần đầu gặp nhau thì đáp lại y như vậy và thêm too.
Where are you from?|I'm from Vietnam./I'm twenty./I'm at school.|Where ... from hỏi quê quán, trả lời bằng I'm from + nơi.`,
sound:'Đuôi -s và -es|Đọc /s/ sau p, t, k, f: works, likes. Đọc /ɪz/ sau s, z, ʃ, tʃ, dʒ: watches, changes. Đọc /z/ sau các âm còn lại: lives, plays.|She lives and works in Taiwan.',
pairs:`live|lɪv|leave|liːv
age|eɪdʒ|eight|eɪt
price|praɪs|prize|praɪz` },

{ vi:'Gia đình', en:'Family', g:'Have, has và sở hữu',
words:`parents|dt|ˈperənts|bố mẹ|đọc đủ nts ở cuối|PAR·ents|My parents live in Vietnam.|Bố mẹ tôi sống ở Việt Nam.
mother|dt|ˈmʌðər|mẹ|đặt lưỡi giữa răng ở th|MOTH·er|My mother is a teacher.|Mẹ tôi là giáo viên.
father|dt|ˈfɑːðər|bố|a mở rộng|FA·ther|His father has a farm.|Bố anh ấy có một nông trại.
brother|dt|ˈbrʌðər|anh, em trai|đọc liền br|BROTH·er|I have one younger brother.|Tôi có một em trai.
sister|dt|ˈsɪstər|chị, em gái|có r ở cuối|SIS·ter|Her sister is a nurse.|Chị cô ấy là y tá.
son|dt|sʌn|con trai|đọc giống hệt sun||Their son is five years old.|Con trai họ năm tuổi.
daughter|dt|ˈdɔːtər|con gái|gh câm, t nhẹ gần như d|DAUGH·ter|He has two daughters.|Ông ấy có hai con gái.
cousin|dt|ˈkʌzn|anh chị em họ|s đọc là z|COUS·in|My cousin works in Taipei.|Anh họ tôi làm ở Đài Bắc.
relative|dt|ˈrelətɪv|họ hàng|nhấn âm đầu|REL·a·tive|We visit our relatives at Tet.|Chúng tôi thăm họ hàng dịp Tết.
married|tt|ˈmerid|đã kết hôn|có d ở cuối|MAR·ried|My sister is married.|Chị tôi đã kết hôn.
husband|dt|ˈhʌzbənd|chồng|s đọc là z|HUS·band|Her husband is an engineer.|Chồng cô ấy là kỹ sư.
wife|dt|waɪf|vợ|giữ f cuối||His wife is from Taiwan.|Vợ anh ấy là người Đài Loan.
children|dt|ˈtʃɪldrən|con cái, trẻ em|số nhiều của child|CHIL·dren|They have two children.|Họ có hai người con.
baby|dt|ˈbeɪbi|em bé|nhấn âm đầu|BA·by|The baby is sleeping.|Em bé đang ngủ.
grandmother|dt|ˈɡrænmʌðər|bà|chữ d thường không đọc|GRAND·moth·er|My grandmother cooks very well.|Bà tôi nấu ăn rất ngon.
grandfather|dt|ˈɡrænfɑːðər|ông|chữ d thường không đọc|GRAND·fa·ther|My grandfather is eighty years old.|Ông tôi tám mươi tuổi.
uncle|dt|ˈʌŋkl|chú, bác, cậu|âm đầu là ʌ|UN·cle|My uncle lives in Hanoi.|Chú tôi sống ở Hà Nội.
aunt|dt|ænt|cô, dì, bác gái|người Mỹ thường đọc giống ant||My aunt has a small shop.|Dì tôi có một cửa hàng nhỏ.
nephew|dt|ˈnefjuː|cháu trai của cô, chú|ph đọc là f|NEPH·ew|My nephew likes cars.|Cháu trai tôi thích ô tô.
love|đt|lʌv|yêu thương|giữ v cuối||I love my family.|Tôi yêu gia đình mình.`,
gram:`I/you/we/they + have; he/she/it + has|Khi nói mình có người thân, đồ vật.|She has two brothers.|Cô ấy có hai anh em trai.
don't/doesn't + have|Khi nói không có. Luôn dùng have sau doesn't.|He doesn't have a sister.|Anh ấy không có chị em gái.
danh từ + 's|Khi nói vật hay người thuộc về một người.|my mother's name|tên của mẹ tôi
my, your, his, her, our, their + danh từ|Khi thay cho tên người sở hữu. Luôn có danh từ theo sau.|Their house is big.|Nhà của họ to.`,
bad:"She doesn't has a car.|She doesn't have a car.|Sau doesn't luôn là động từ nguyên mẫu.",
quiz:`He ___ one daughter.|has/have/is|Nói có con, có anh chị em thì dùng have. He, she, it dùng has.
This is my ___ car.|father's/father/fathers|Thêm 's sau người sở hữu để nói đồ của người đó.
She doesn't ___ a cousin.|have/has/having|Sau doesn't dùng nguyên mẫu have, không dùng has.
Lan and Hoa love ___ mother.|their/her/his|Hai người trở lên sở hữu thì dùng their.
My ___ house is old. (bố mẹ)|parents'/parent/parents|Danh từ số nhiều đã có s thì chỉ thêm dấu ' phía sau.
___ you have any brothers?|Do/Does/Are|Hỏi có hay không với have: you dùng Do.`,
talk:`A|Do you have any brothers or sisters?|Bạn có anh chị em không?
B|Yes, I have a sister.|Có, mình có một chị gái.
A|What's your sister's name?|Chị bạn tên gì?
B|Her name is Lan. She's married.|Chị ấy tên Lan. Chị ấy đã kết hôn.
A|Do your parents live with you?|Bố mẹ có sống cùng bạn không?
B|No, they live in Vietnam. I call them every week.|Không, bố mẹ mình ở Việt Nam. Tuần nào mình cũng gọi.`,
reply:`Do you have any brothers or sisters?|No, I'm an only child./Yes, I am./He is my father.|Hỏi Do you have thì đáp Yes, I do, No, I don't hoặc kể ra. Only child là con một.
How old is your son?|He's five./He's tall./He's at school.|How old hỏi tuổi, trả lời bằng to be + số tuổi.
Is your sister married?|Yes, she is./Yes, she does./Yes, she has.|Câu hỏi mở đầu bằng Is thì trả lời ngắn cũng bằng is.`,
sound:'Âm th rung /ð/|Đặt đầu lưỡi chạm nhẹ răng trên, thổi hơi và rung cổ họng. Không thay bằng d hoặc z.|My mother and father live with my brother.',
pairs:`they|ðeɪ|day|deɪ
then|ðen|den|den
breathe|briːð|breeze|briːz` },

{ vi:'Sinh hoạt hằng ngày', en:'Daily life', g:'Trạng từ tần suất, giờ giấc',
words:`wake up|đt|weɪk ˈʌp|thức dậy|nối k sang up|wake·UP|I wake up at six.|Tôi thức dậy lúc sáu giờ.
breakfast|dt|ˈbrekfəst|bữa sáng|ea đọc là e|BREAK·fast|I eat breakfast at school.|Tôi ăn sáng ở trường.
shower|dt|ˈʃaʊər|việc tắm vòi sen|bắt đầu bằng ʃ|SHOW·er|He takes a shower at night.|Anh ấy tắm vào buổi tối.
early|trt|ˈɜːrli|sớm|cong lưỡi ở r|EAR·ly|She gets up early.|Cô ấy dậy sớm.
late|tt|leɪt|muộn|giữ t cuối||Don't be late for class.|Đừng đi học muộn.
always|trt|ˈɔːlweɪz|luôn luôn|kết thúc bằng z|AL·ways|I always drink water in the morning.|Buổi sáng tôi luôn uống nước.
usually|trt|ˈjuːʒuəli|thường xuyên|s đọc là ʒ|U·su·al·ly|We usually eat dinner together.|Chúng tôi thường ăn tối cùng nhau.
sometimes|trt|ˈsʌmtaɪmz|thỉnh thoảng|nhấn âm đầu|SOME·times|I sometimes work on Saturday.|Thỉnh thoảng tôi làm thứ Bảy.
never|trt|ˈnevər|không bao giờ|có r ở cuối|NEV·er|He never drinks coffee.|Anh ấy không bao giờ uống cà phê.
night shift|dt|ˈnaɪt ʃɪft|ca đêm|đọc đủ ft|NIGHT·shift|My brother works the night shift.|Anh trai tôi làm ca đêm.
get dressed|đt|ɡet ˈdrest|mặc quần áo|ed đọc là t|get·DRESSED|I get dressed after breakfast.|Tôi mặc quần áo sau bữa sáng.
brush|đt|brʌʃ|chải, đánh răng|kết thúc bằng ʃ||I brush my teeth twice a day.|Tôi đánh răng hai lần một ngày.
lunch|dt|lʌntʃ|bữa trưa|giữ tʃ cuối||We have lunch at twelve.|Chúng tôi ăn trưa lúc mười hai giờ.
dinner|dt|ˈdɪnər|bữa tối|i ngắn, có r cuối|DIN·ner|Dinner is ready.|Bữa tối xong rồi.
cook|đt|kʊk|nấu ăn|ʊ ngắn, không kéo dài||My father cooks on Sunday.|Bố tôi nấu ăn vào Chủ nhật.
clean|đt|kliːn|dọn dẹp|đọc liền cl||I clean my room every week.|Tuần nào tôi cũng dọn phòng.
sleep|đt|sliːp|ngủ|iː dài, khác slip||I sleep seven hours a night.|Mỗi đêm tôi ngủ bảy tiếng.
weekend|dt|ˈwiːkend|cuối tuần|đọc đủ nd|WEEK·end|What do you do on the weekend?|Cuối tuần bạn làm gì?
laundry|dt|ˈlɔːndri|việc giặt đồ|đi với do, không đi với make|LAUN·dry|I do my laundry at night.|Tôi giặt đồ vào buổi tối.
busy|tt|ˈbɪzi|bận|u đọc là ɪ|BUS·y|I'm busy this week.|Tuần này tôi bận.`,
gram:`S + always/usually/sometimes/never + V|Khi nói mức độ thường xuyên. Trạng từ đứng trước động từ thường.|I usually wake up at six.|Tôi thường dậy lúc 6 giờ.
S + to be + trạng từ|Với to be thì trạng từ đứng sau.|She is never late.|Cô ấy không bao giờ trễ.
at + giờ; on + ngày; in + buổi, tháng, năm|Khi nói thời gian. Riêng ban đêm nói at night.|at 7:30, on Monday, in May|lúc 7:30, vào thứ Hai, vào tháng Năm`,
bad:'I go usually to school.|I usually go to school.|Trạng từ tần suất đứng trước động từ thường.',
quiz:`He ___ tired.|is always/always is/always|Với to be, trạng từ tần suất đứng sau to be.
Class starts ___ 8:20.|at/on/in|Giờ cụ thể dùng at.
I don't work ___ Sunday.|on/at/in|Ngày trong tuần dùng on.
She ___ breakfast at home.|usually eats/eats usually/usually eat|Trạng từ đứng trước động từ thường, và she thì động từ thêm s.
We study ___ the morning.|in/on/at|Buổi sáng, chiều, tối dùng in the. Chỉ có night là at night.
He ___ late. Everyone likes that.|is never/never/doesn't never|Never đã mang nghĩa phủ định nên không thêm not. Với to be thì đứng sau is.`,
talk:`A|What time do you get up?|Bạn dậy lúc mấy giờ?
B|I usually get up at seven.|Mình thường dậy lúc 7 giờ.
A|Do you eat breakfast?|Bạn có ăn sáng không?
B|Sometimes. I'm always in a hurry.|Thỉnh thoảng thôi. Lúc nào mình cũng vội.
A|What do you do in the evening?|Buổi tối bạn làm gì?
B|I study English and go to bed early.|Mình học tiếng Anh rồi đi ngủ sớm.`,
reply:`What time do you get up?|At about seven./On Monday./In May.|What time hỏi giờ, trả lời bằng at + giờ.
How often do you exercise?|Twice a week./At six./With my friend.|How often hỏi mức độ thường xuyên: once, twice, three times a week.
You're late!|Sorry, I missed the bus./You're welcome./Yes, I like it.|Khi đến muộn thì xin lỗi rồi nói lý do ngắn.`,
sound:'Âm /s/, /ʃ/ và /ʒ/|/s/: lưỡi gần răng, môi dẹt. /ʃ/: môi hơi tròn, lưỡi lùi. /ʒ/: như ʃ nhưng rung cổ họng.|She usually takes a short shower.',
pairs:`see|siː|she|ʃiː
sip|sɪp|ship|ʃɪp
sort|sɔːrt|short|ʃɔːrt` },

{ vi:'Ăn uống', en:'Food and drink', g:'Đếm được, some và any',
words:`rice|dt|raɪs|cơm, gạo|r cong lưỡi, giữ s cuối||I eat rice every day.|Ngày nào tôi cũng ăn cơm.
vegetable|dt|ˈvedʒtəbl|rau củ|chỉ 3 âm tiết|VEGE·ta·ble|Eat more vegetables.|Hãy ăn nhiều rau hơn.
chicken|dt|ˈtʃɪkɪn|thịt gà|i ngắn|CHICK·en|I'd like some fried chicken.|Cho tôi ít gà rán.
beef|dt|biːf|thịt bò|giữ f cuối||Taiwan has great beef noodles.|Đài Loan có mì bò rất ngon.
fruit|dt|fruːt|trái cây|ui đọc là uː||Fruit is good for you.|Trái cây tốt cho bạn.
water|dt|ˈwɔːtər|nước|t nhẹ gần như d|WA·ter|Can I have some water?|Cho tôi xin ít nước được không?
menu|dt|ˈmenjuː|thực đơn|nhấn âm đầu|MEN·u|Could I see the menu, please?|Cho tôi xem thực đơn được không?
check|dt|tʃek|hóa đơn ở nhà hàng|người Anh dùng bill||Can we have the check, please?|Cho chúng tôi thanh toán.
hungry|tt|ˈhʌŋɡri|đói|khác angry là tức giận|HUN·gry|I'm hungry. Let's eat.|Tôi đói rồi. Đi ăn thôi.
delicious|tt|dɪˈlɪʃəs|ngon|nhấn âm hai|de·LI·cious|This soup is delicious.|Món canh này ngon quá.
bread|dt|bred|bánh mì|ea đọc là e||I eat bread for breakfast.|Tôi ăn bánh mì buổi sáng.
egg|dt|eɡ|trứng|giữ ɡ cuối||I'd like two eggs.|Cho tôi hai quả trứng.
fish|dt|fɪʃ|cá|kết thúc bằng ʃ||This fish is fresh.|Con cá này tươi.
noodles|dt|ˈnuːdlz|mì, bún|thường dùng số nhiều|NOO·dles|These noodles are too hot.|Mì này nóng quá.
soup|dt|suːp|canh, súp|ou đọc là uː||Would you like some soup?|Bạn ăn chút canh không?
coffee|dt|ˈkɔːfi|cà phê|nhấn âm đầu|COF·fee|I drink coffee without sugar.|Tôi uống cà phê không đường.
order|đt|ˈɔːrdər|gọi món|hai âm r đều đọc|OR·der|Can I order now?|Tôi gọi món bây giờ được không?
spicy|tt|ˈspaɪsi|cay|không chèn ơ giữa s và p|SPIC·y|Is this dish spicy?|Món này có cay không?
sweet|tt|swiːt|ngọt|đọc liền sw||This tea is too sweet.|Trà này ngọt quá.
thirsty|tt|ˈθɜːrsti|khát|th không rung|THIRST·y|I'm thirsty after the game.|Tôi khát sau trận đấu.`,
gram:`a/an + danh từ đếm được số ít|Khi nói một cái, một quả.|an apple, a banana|một quả táo, một quả chuối
danh từ không đếm được|Rice, water, beef, bread không thêm s và không dùng a, an.|I eat rice.|Tôi ăn cơm.
some|Trong câu khẳng định, và khi mời hoặc xin lịch sự.|Would you like some water?|Bạn uống nước không?
any|Trong câu phủ định và câu hỏi thông thường.|We don't have any fruit.|Chúng tôi không có trái cây.
a glass of, a bowl of|Khi muốn đếm thứ không đếm được.|a bowl of rice|một bát cơm`,
bad:'I eat a rice.|I eat rice.|Rice không đếm được nên không dùng a.',
quiz:`There isn't ___ beef.|any/some/a|Câu phủ định dùng any.
I'd like ___ vegetables, please.|some/any/a|Câu khẳng định và khi gọi món dùng some.
I eat ___ every day.|rice/a rice/rices|Rice không đếm được: không a, không s.
Would you like ___ tea?|some/any/a|Khi mời người khác, câu hỏi vẫn dùng some vì mong họ đồng ý.
I want ___ apple.|an/a/some|Trước nguyên âm dùng an. Apple đếm được, số ít.
Can I have a ___ of water?|glass/bowl/piece|Nước đếm bằng glass (ly) hoặc bottle (chai). Bowl cho cơm, canh; piece cho bánh.`,
talk:`A|Are you ready to order?|Bạn gọi món chưa?
B|Yes, I'd like some fried rice, please.|Rồi, cho tôi cơm chiên.
A|Anything to drink?|Bạn uống gì không?
B|Just a glass of water, please.|Chỉ một ly nước thôi.
A|Sure. Anything else?|Vâng. Còn gì nữa không ạ?
B|No, that's all. Thank you.|Không, vậy thôi. Cảm ơn.`,
reply:`Are you ready to order?|Yes, I'd like the beef noodles./Yes, I'm hungry too./It's on the table.|Gọi món lịch sự bằng I'd like, nhẹ nhàng hơn I want.
Anything else?|No, that's all./Yes, I am./Nothing is here.|Người phục vụ hỏi còn gọi thêm không. That's all nghĩa là đủ rồi.
How is the soup?|It's delicious./It's ten dollars./It's a bowl.|How is hỏi cảm nhận, trả lời bằng tính từ.`,
sound:'Âm r và l|r: cong lưỡi về sau, không chạm đâu cả. l: đầu lưỡi chạm sau răng trên.|Fried rice and a little water, please.',
pairs:`rice|raɪs|lice|laɪs
right|raɪt|light|laɪt
fry|fraɪ|fly|flaɪ` },

{ vi:'Mua sắm', en:'Shopping', g:'How much, how many, so sánh',
words:`price|dt|praɪs|giá|giữ s cuối||What's the price of this bag?|Cái túi này giá bao nhiêu?
size|dt|saɪz|cỡ|kết thúc bằng z||Do you have a bigger size?|Bạn có cỡ lớn hơn không?
cash|dt|kæʃ|tiền mặt|æ mở rộng||Can I pay in cash?|Tôi trả tiền mặt được không?
credit card|dt|ˈkredɪt kɑːrd|thẻ tín dụng|có r trong card|CRED·it·card|Do you take credit cards?|Ở đây nhận thẻ tín dụng không?
discount|dt|ˈdɪskaʊnt|giảm giá|nhấn âm đầu|DIS·count|Students get a discount.|Sinh viên được giảm giá.
receipt|dt|rɪˈsiːt|biên lai|p câm|re·CEIPT|Here is your receipt.|Biên lai của bạn đây.
try on|đt|traɪ ˈɑːn|mặc thử|nhấn vào on|try·ON|Can I try on this jacket?|Tôi mặc thử áo khoác này được không?
cheap|tt|tʃiːp|rẻ|iː dài, khác chip||This shirt is very cheap.|Cái áo này rất rẻ.
expensive|tt|ɪkˈspensɪv|đắt|nhấn âm hai|ex·PEN·sive|That phone is too expensive.|Điện thoại đó đắt quá.
better|tt|ˈbetər|tốt hơn|t nhẹ gần như d|BET·ter|This one is better.|Cái này tốt hơn.
store|dt|stɔːr|cửa hàng|người Anh hay dùng shop||The store opens at nine.|Cửa hàng mở cửa lúc chín giờ.
clothes|dt|kloʊz|quần áo|chỉ 1 âm tiết, đọc giống close (đóng)||I need some new clothes.|Tôi cần ít quần áo mới.
shirt|dt|ʃɜːrt|áo sơ mi|cong lưỡi ở r, giữ t cuối||This shirt looks good on you.|Bạn mặc áo này đẹp đấy.
shoes|dt|ʃuːz|giày|kết thúc bằng z||These shoes are too small.|Đôi giày này nhỏ quá.
market|dt|ˈmɑːrkɪt|chợ|có r ở giữa|MAR·ket|The night market is very busy.|Chợ đêm rất đông.
customer|dt|ˈkʌstəmər|khách hàng|nhấn âm đầu|CUS·tom·er|The customer is waiting.|Khách hàng đang đợi.
buy|đt|baɪ|mua|quá khứ là bought||I want to buy a new phone.|Tôi muốn mua điện thoại mới.
sell|đt|sel|bán|quá khứ là sold||They sell fruit here.|Ở đây họ bán trái cây.
pay|đt|peɪ|trả tiền|quá khứ là paid||Where do I pay?|Tôi trả tiền ở đâu?
return|đt|rɪˈtɜːrn|trả lại hàng|nhấn âm hai|re·TURN|Can I return this shirt?|Tôi trả lại áo này được không?`,
gram:`How much + danh từ không đếm được; How much is...?|Khi hỏi lượng hoặc hỏi giá tiền.|How much is this shirt?|Áo này bao nhiêu tiền?
How many + danh từ số nhiều|Khi hỏi số lượng thứ đếm được.|How many shirts do you want?|Bạn muốn mấy cái áo?
tính từ ngắn + er + than|Khi so sánh hai thứ, tính từ một âm tiết.|This bag is cheaper than that one.|Túi này rẻ hơn túi kia.
more + tính từ dài + than|Khi so sánh hai thứ, tính từ từ hai âm tiết trở lên, trừ từ đuôi y như happier.|It's more expensive than mine.|Nó đắt hơn cái của tôi.
the + -est; the most + tính từ|Khi so sánh từ ba thứ trở lên.|This is the cheapest one.|Đây là cái rẻ nhất.`,
bad:"It's more cheaper.|It's cheaper.|Đã có đuôi er thì không dùng more.",
quiz:`How ___ shoes do you have?|many/much/any|Shoes đếm được, số nhiều nên hỏi bằng many.
How ___ is this bag?|much/many/more|Hỏi giá luôn dùng How much.
This phone is ___ than that one. (đắt)|more expensive/expensiver/most expensive|Expensive dài nên so sánh hai thứ bằng more ... than.
This is the ___ price in town.|best/better/goodest|So sánh nhất của good là the best, dạng bất quy tắc.
My bag is ___ than yours. (rẻ)|cheaper/more cheap/cheapest|Cheap một âm tiết nên thêm er, rồi than.
How ___ money do you need?|much/many/most|Money không đếm được nên dùng much, dù tiền có thể đếm tờ.`,
talk:`A|How much is this jacket?|Áo khoác này bao nhiêu?
B|It's thirty dollars.|30 đô.
A|Do you have a bigger size?|Có cỡ lớn hơn không?
B|Sure. You can try it on over there.|Có. Bạn có thể thử ở đằng kia.
A|It fits well. I'll take it.|Vừa lắm. Tôi lấy cái này.
B|Great. Cash or card?|Vâng. Tiền mặt hay thẻ ạ?`,
reply:`Can I help you?|Yes, I'm looking for a jacket./Yes, you're right./No, I can't.|Người bán hỏi bạn cần gì. I'm looking for nghĩa là tôi đang tìm mua.
Cash or card?|Card, please./Yes, please./Thirty dollars.|Câu hỏi có or thì chọn một, không trả lời yes.
Does it fit?|No, it's too small./No, it's too far./Yes, it's thirty.|Fit là vừa người, nên đáp về cỡ: too small, too big.`,
sound:'13 hay 30|-teen nhấn cuối và kéo dài: thirTEEN. -ty nhấn đầu, t nhẹ gần như d: THIRty.|Is it thirteen dollars or thirty dollars?',
pairs:`thirteen|ˌθɜːrˈtiːn|thirty|ˈθɜːrti
fifteen|ˌfɪfˈtiːn|fifty|ˈfɪfti
cheap|tʃiːp|chip|tʃɪp
seat|siːt|sit|sɪt` },

{ vi:'Trường học', en:'School', g:'Can, must, have to',
words:`teacher|dt|ˈtiːtʃər|giáo viên|có r ở cuối|TEACH·er|Our teacher speaks slowly.|Giáo viên của chúng tôi nói chậm.
classroom|dt|ˈklæsruːm|lớp học|æ mở rộng|CLASS·room|The classroom is on the second floor.|Lớp học ở tầng hai.
subject|dt|ˈsʌbdʒɪkt|môn học|đọc đủ kt|SUB·ject|My favorite subject is math.|Môn tôi thích nhất là toán.
homework|dt|ˈhoʊmwɜːrk|bài tập về nhà|không thêm s|HOME·work|I have to do my homework.|Tôi phải làm bài tập.
exam|dt|ɪɡˈzæm|kỳ thi|x đọc là ɡz|ex·AM|We have an exam on Friday.|Thứ Sáu chúng tôi có bài thi.
question|dt|ˈkwestʃən|câu hỏi|ti đọc là tʃ|QUES·tion|Can I ask a question?|Em hỏi được không ạ?
schedule|dt|ˈskedʒuːl|thời khóa biểu|giọng Mỹ bắt đầu bằng sk|SCHED·ule|Check your class schedule.|Hãy xem thời khóa biểu.
library|dt|ˈlaɪbreri|thư viện|đọc đủ hai âm r|LI·brar·y|You must be quiet in the library.|Phải giữ im lặng trong thư viện.
dormitory|dt|ˈdɔːrmətɔːri|ký túc xá|nói ngắn là dorm|DOR·mi·tor·y|I live in the school dormitory.|Tôi ở ký túc xá của trường.
pass|đt|pæs|đỗ, vượt qua|giữ s cuối||I hope I pass the exam.|Tôi mong mình thi đỗ.
book|dt|bʊk|sách|ʊ ngắn, giữ k cuối||Open your book, please.|Hãy mở sách ra.
notebook|dt|ˈnoʊtbʊk|vở ghi|nhấn âm đầu|NOTE·book|I write new words in my notebook.|Tôi ghi từ mới vào vở.
pen|dt|pen|bút mực|e ngắn, khác pan||Can I use your pen?|Tôi dùng bút của bạn được không?
classmate|dt|ˈklæsmeɪt|bạn cùng lớp|giữ t cuối|CLASS·mate|My classmates are very funny.|Các bạn cùng lớp tôi rất vui tính.
answer|dt|ˈænsər|câu trả lời|chữ w câm|AN·swer|I don't know the answer.|Tôi không biết câu trả lời.
learn|đt|lɜːrn|học được|cong lưỡi ở r||I learn ten words a day.|Mỗi ngày tôi học mười từ.
read|đt|riːd|đọc|quá khứ viết giống nhưng đọc là red||I read before bed.|Tôi đọc sách trước khi ngủ.
write|đt|raɪt|viết|chữ w câm||Please write your name here.|Hãy viết tên bạn vào đây.
easy|tt|ˈiːzi|dễ|s đọc là z|EAS·y|The first question is easy.|Câu hỏi đầu tiên dễ.
difficult|tt|ˈdɪfɪkəlt|khó|đọc đủ lt|DIF·fi·cult|Chinese writing is difficult.|Viết chữ Hán khó.`,
gram:`can + V|Khi nói khả năng hoặc xin phép.|Can I ask a question?|Em hỏi được không ạ?
must + V|Khi bắt buộc, giọng mạnh hoặc trong nội quy.|You must be quiet.|Bạn phải giữ im lặng.
have to/has to + V|Khi phải làm vì quy định hay hoàn cảnh. Dùng nhiều khi nói chuyện.|She has to study tonight.|Tối nay cô ấy phải học.
mustn't + V|Khi cấm làm.|You mustn't use your phone.|Bạn không được dùng điện thoại.
don't have to + V|Khi không cần làm, làm cũng được.|You don't have to come.|Bạn không cần đến.`,
bad:'He can speaks English.|He can speak English.|Sau can, must động từ luôn nguyên mẫu, không thêm s hay to.',
quiz:`She ___ do her homework.|has to/have to/having to|Phải làm do hoàn cảnh dùng have to. She thì là has to.
It's Sunday. You ___ go to school.|don't have to/mustn't/can't|Chủ nhật thì không cần đi, chứ không bị cấm. Không cần là don't have to.
He can ___ English.|speak/speaks/to speak|Sau can là động từ nguyên mẫu, không s, không to.
You ___ use your phone in the exam.|mustn't/don't have to/must|Trong phòng thi điện thoại bị cấm. Cấm thì dùng mustn't.
___ I borrow your pen?|Can/Must/Have|Xin phép hoặc mượn đồ thân mật dùng Can I.
I'm sorry, I ___ come. I'm busy.|can't/don't can/not can|Phủ định của can là can't, không đi với don't.`,
talk:`A|Can I borrow your book?|Mình mượn sách được không?
B|Sorry, I can't lend it today. I have to study.|Xin lỗi, hôm nay không được. Mình phải học.
A|Do you have an exam?|Bạn có bài thi à?
B|Yes, on Friday. I'm nervous.|Ừ, thứ Sáu. Mình lo quá.
A|Don't worry. You can do it.|Đừng lo. Bạn làm được mà.
B|Thanks. Do you want to study together?|Cảm ơn. Bạn muốn học chung không?`,
reply:`Can I ask a question?|Sure, go ahead./Yes, I am./No, I don't.|Go ahead nghĩa là cứ tự nhiên, dùng khi cho phép.
Good luck on your exam!|Thanks!/Sorry!/You too late.|Được chúc may mắn thì chỉ cần cảm ơn.
I don't understand this word.|Let me explain./Let me see you./Let it go.|Let me explain nghĩa là để tôi giải thích.`,
sound:"can và can't|can trong câu đọc yếu và nhanh /kən/: I can GO. can't đọc rõ và mạnh /kænt/: I CAN'T go. have to thường đọc /ˈhæftə/.|I can swim, but I can't dive.",
pairs:`can|kæn|can't|kænt
pass|pæs|path|pæθ
bad|bæd|bed|bed` },

{ vi:'Công việc', en:'Work', g:'Hiện tại tiếp diễn',
words:`factory|dt|ˈfæktri|nhà máy|thường đọc 2 âm tiết|FAC·tory|He works in a big factory.|Anh ấy làm ở một nhà máy lớn.
machine|dt|məˈʃiːn|máy móc|ch đọc là ʃ, nhấn âm hai|ma·CHINE|I am checking the machine.|Tôi đang kiểm tra máy.
coworker|dt|ˈkoʊwɜːrkər|đồng nghiệp|nhấn âm đầu|CO·work·er|My coworkers are helpful.|Đồng nghiệp của tôi hay giúp đỡ.
manager|dt|ˈmænɪdʒər|quản lý|nhấn âm đầu|MAN·a·ger|The manager is talking to a new worker.|Quản lý đang nói chuyện với công nhân mới.
shift|dt|ʃɪft|ca làm|đọc đủ ft||My shift starts at eight.|Ca của tôi bắt đầu lúc tám giờ.
overtime|dt|ˈoʊvərtaɪm|giờ làm thêm|nhấn âm đầu|O·ver·time|We are working overtime this week.|Tuần này chúng tôi đang làm thêm giờ.
salary|dt|ˈsæləri|lương|nhấn âm đầu|SAL·a·ry|The salary is good.|Lương khá tốt.
safety|dt|ˈseɪfti|an toàn|2 âm tiết|SAFE·ty|Safety comes first.|An toàn là trên hết.
interview|dt|ˈɪntərvjuː|phỏng vấn|nhấn âm đầu|IN·ter·view|I have a job interview tomorrow.|Mai tôi có buổi phỏng vấn.
experience|dt|ɪkˈspɪriəns|kinh nghiệm|nhấn âm hai|ex·PE·ri·ence|Do you have any work experience?|Bạn có kinh nghiệm làm việc không?
office|dt|ˈɔːfɪs|văn phòng|nhấn âm đầu|OF·fice|The office is on the third floor.|Văn phòng ở tầng ba.
boss|dt|bɔːs|sếp|giữ s cuối||My boss is kind.|Sếp tôi tốt bụng.
team|dt|tiːm|đội, nhóm|iː dài||Our team has six people.|Nhóm của chúng tôi có sáu người.
meeting|dt|ˈmiːtɪŋ|cuộc họp|t nhẹ gần như d|MEET·ing|The meeting starts at ten.|Cuộc họp bắt đầu lúc mười giờ.
break|dt|breɪk|giờ nghỉ giải lao|ea đọc là eɪ||Let's take a break.|Nghỉ giải lao thôi.
uniform|dt|ˈjuːnɪfɔːrm|đồng phục|bắt đầu bằng ju|U·ni·form|We wear a uniform at work.|Chúng tôi mặc đồng phục khi làm việc.
gloves|dt|ɡlʌvz|găng tay|kết thúc bằng vz||Wear your gloves, please.|Hãy đeo găng tay vào.
engineer|dt|ˌendʒɪˈnɪr|kỹ sư|nhấn âm cuối|en·gi·NEER|The engineer is checking line two.|Kỹ sư đang kiểm tra dây chuyền hai.
fix|đt|fɪks|sửa chữa|x đọc là ks||Can you fix this machine?|Bạn sửa được máy này không?
careful|tt|ˈkerfl|cẩn thận|nhấn âm đầu|CARE·ful|Be careful. It's hot.|Cẩn thận. Nóng đấy.`,
gram:`S + am/is/are + V-ing|Khi việc đang diễn ra lúc nói, hoặc tạm thời dạo này.|I am checking the machine.|Tôi đang kiểm tra máy.
S + am/is/are + not + V-ing|Khi nói hiện không làm việc đó.|He isn't working today.|Hôm nay anh ấy không làm.
What + am/is/are + S + V-ing?|Khi hỏi ai đang làm gì.|What are you doing?|Bạn đang làm gì?
Hiện tại đơn|Dùng cho việc thường xuyên, khác với việc đang làm.|I work in a factory.|Tôi làm ở nhà máy.`,
bad:'I am know him.|I know him.|Know, want, like, need thường không dùng dạng tiếp diễn.',
quiz:`Look! The manager ___ to a new worker.|is talking/talks/talk|Look! báo hiệu việc đang xảy ra ngay lúc nói nên dùng is + V-ing.
She ___ here every day.|works/is working/work|Every day là thói quen nên dùng hiện tại đơn, she thêm s.
We ___ this machine now.|aren't using/don't using/not use|Now đi với tiếp diễn. Phủ định thêm not sau are.
I ___ a new job.|want/am wanting/wanting|Want chỉ mong muốn, không phải hành động, nên không dùng V-ing.
What ___ you doing?|are/do/is|Hỏi việc đang làm: What + are + you + V-ing.
He is ___ to the office.|running/runing/run|Một nguyên âm và một phụ âm cuối, nhấn vào đó: gấp đôi phụ âm rồi thêm ing.`,
talk:`A|Tell me about your job.|Hãy kể về công việc của bạn.
B|I work in a factory. I check the machines.|Tôi làm ở nhà máy. Tôi kiểm tra máy móc.
A|Are you working the night shift this week?|Tuần này bạn làm ca đêm à?
B|No, I'm working the day shift.|Không, tôi đang làm ca ngày.
A|What are you good at?|Bạn giỏi việc gì?
B|I'm careful, and I learn quickly.|Tôi cẩn thận và học nhanh.`,
reply:`Tell me about yourself.|I'm a student, and I work part-time./I'm fine, thank you./Yes, I can.|Câu mở đầu phỏng vấn: nói ngắn mình là ai, học gì, làm gì.
What are your strengths?|I'm careful and I work hard./I'm twenty years old./I start at eight.|Strengths là điểm mạnh, trả lời bằng tính cách hoặc kỹ năng.
Can you work overtime tonight?|Sure, no problem./I'm working now yesterday./It's a machine.|Đồng ý thì nói Sure, no problem. Từ chối lịch sự: Sorry, I can't tonight.`,
sound:'work và walk|work /wɜːrk/: cong lưỡi, có r. walk /wɔːk/: không có r, chữ l câm. Đuôi -ing kết thúc ở mũi, không bật g.|I walk to work every morning.',
pairs:`work|wɜːrk|walk|wɔːk
thin|θɪn|thing|θɪŋ
shift|ʃɪft|sift|sɪft` },

{ vi:'Du lịch', en:'Travel', g:'Quá khứ đơn',
words:`trip|dt|trɪp|chuyến đi|i ngắn, giữ p cuối||We had a great trip.|Chúng tôi có chuyến đi tuyệt vời.
passport|dt|ˈpæspɔːrt|hộ chiếu|có r trong port|PASS·port|Can I see your passport?|Cho tôi xem hộ chiếu.
ticket|dt|ˈtɪkɪt|vé|nhấn âm đầu|TICK·et|I bought two train tickets.|Tôi đã mua hai vé tàu.
flight|dt|flaɪt|chuyến bay|gh câm||Our flight was late.|Chuyến bay của chúng tôi bị trễ.
luggage|dt|ˈlʌɡɪdʒ|hành lý|không thêm s|LUG·gage|My luggage is very heavy.|Hành lý của tôi rất nặng.
hotel|dt|hoʊˈtel|khách sạn|nhấn âm hai|ho·TEL|The hotel was near the beach.|Khách sạn ở gần bãi biển.
train station|dt|ˈtreɪn steɪʃn|ga tàu|nhấn vào train|TRAIN·sta·tion|Where is the train station?|Ga tàu ở đâu?
beach|dt|biːtʃ|bãi biển|iː phải kéo dài||We walked on the beach.|Chúng tôi đi dạo trên bãi biển.
map|dt|mæp|bản đồ|æ mở rộng||I looked at the map.|Tôi đã xem bản đồ.
visit|đt|ˈvɪzɪt|thăm|s đọc là z|VIS·it|They visited Tainan last week.|Tuần trước họ thăm Đài Nam.
airport|dt|ˈerpɔːrt|sân bay|hai âm r đều đọc|AIR·port|How do I get to the airport?|Tôi đến sân bay bằng cách nào?
plane|dt|pleɪn|máy bay|đọc liền pl||The plane leaves at noon.|Máy bay cất cánh lúc giữa trưa.
bus stop|dt|ˈbʌs stɑːp|trạm xe buýt|nhấn vào bus|BUS·stop|The bus stop is over there.|Trạm xe buýt ở đằng kia.
taxi|dt|ˈtæksi|xe taxi|x đọc là ks|TAX·i|We took a taxi to the hotel.|Chúng tôi đi taxi về khách sạn.
room|dt|ruːm|phòng|uː dài, ngậm môi ở m||I'd like a room for two nights.|Tôi muốn đặt phòng hai đêm.
mountain|dt|ˈmaʊntn|núi|âm cuối đọc rất nhẹ|MOUN·tain|The mountain was beautiful.|Ngọn núi rất đẹp.
photo|dt|ˈfoʊtoʊ|ảnh chụp|t nhẹ gần như d|PHO·to|Can you take a photo for us?|Bạn chụp ảnh giúp chúng tôi được không?
travel|đt|ˈtrævl|đi du lịch|nhấn âm đầu|TRAV·el|I want to travel to Japan.|Tôi muốn đi du lịch Nhật Bản.
arrive|đt|əˈraɪv|đến nơi|nhấn âm hai|ar·RIVE|We arrived late at night.|Chúng tôi đến nơi lúc đêm muộn.
far|tt|fɑːr|xa|có r ở cuối||Is it far from here?|Chỗ đó có xa đây không?`,
gram:`S + V-ed|Khi việc đã xong trong quá khứ, thường có yesterday, last week, ago.|We visited Tainan last week.|Tuần trước chúng tôi thăm Đài Nam.
Động từ bất quy tắc|Phải thuộc: go went, take took, see saw, buy bought, eat ate, have had.|I went to Taipei.|Tôi đã đi Đài Bắc.
was/were|To be ở quá khứ: I, he, she, it was; you, we, they were.|The hotel was clean.|Khách sạn sạch.
didn't + V; Did + S + V?|Khi phủ định hoặc hỏi về quá khứ. Động từ về nguyên mẫu.|Did you see the beach?|Bạn có thấy bãi biển không?`,
bad:"I didn't went.|I didn't go.|Did đã mang nghĩa quá khứ nên động từ về nguyên mẫu.",
quiz:`I ___ to Taipei last month.|went/go/goed|Last month là quá khứ đã xong. Go bất quy tắc: went.
They ___ tickets yesterday.|didn't buy/didn't bought/don't bought|Phủ định quá khứ: didn't + động từ nguyên mẫu.
The rooms ___ clean.|were/was/did|Rooms số nhiều nên to be quá khứ là were.
___ you take the train?|Did/Do/Were|Hỏi một việc đã qua với động từ thường thì dùng Did.
We ___ at a small hotel two days ago.|stayed/stay/staied|Ago đi với quá khứ đơn. Stay có nguyên âm trước y nên chỉ thêm ed.
I ___ very tired after the flight.|was/were/did|I đi với was. Tired là tính từ nên cần to be.`,
talk:`A|How was your trip?|Chuyến đi thế nào?
B|It was great! We stayed near the beach.|Tuyệt lắm! Bọn mình ở gần biển.
A|Did you take a train?|Bạn đi tàu à?
B|No, we took a bus.|Không, bọn mình đi xe buýt.
A|What did you eat?|Bạn đã ăn gì?
B|We ate a lot of seafood. It was delicious.|Bọn mình ăn nhiều hải sản. Ngon lắm.`,
reply:`How was your trip?|It was amazing./I went by bus./It is a trip.|How was hỏi cảm nhận về việc đã qua, đáp It was + tính từ.
Excuse me, where is the train station?|Go straight and turn left./It's nine o'clock./I like trains.|Chỉ đường: go straight đi thẳng, turn left rẽ trái, turn right rẽ phải.
Have a nice trip!|Thank you!/Me too yesterday./Yes, I did.|Được chúc thì cảm ơn. Nếu người kia cũng đi, nói You too.`,
sound:'Đuôi -ed|/t/ sau p, k, f, s, ʃ, tʃ: walked, watched. /ɪd/ sau t, d: visited, wanted. /d/ sau các âm còn lại: stayed. Walked chỉ có một âm tiết.|We walked, visited a temple, and stayed late.',
pairs:`beach|biːtʃ|bit|bɪt
walk|wɔːk|walked|wɔːkt
trip|trɪp|chip|tʃɪp` },

{ vi:'Sức khỏe', en:'Health', g:"Should và shouldn't",
words:`headache|dt|ˈhedeɪk|đau đầu|ch đọc là k|HEAD·ache|I have a headache.|Tôi đau đầu.
fever|dt|ˈfiːvər|sốt|iː dài|FE·ver|The baby has a fever.|Em bé bị sốt.
cough|dt|kɔːf|ho|gh đọc là f||She has a bad cough.|Cô ấy ho nặng.
sore throat|dt|ˌsɔːr ˈθroʊt|đau họng|th không rung|sore·THROAT|He has a sore throat.|Anh ấy đau họng.
medicine|dt|ˈmedɪsn|thuốc|nhấn âm đầu|MED·i·cine|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
doctor|dt|ˈdɑːktər|bác sĩ|o đọc là ɑː|DOC·tor|You should see a doctor.|Bạn nên đi khám.
hospital|dt|ˈhɑːspɪtl|bệnh viện|nhấn âm đầu|HOS·pi·tal|The hospital is near my school.|Bệnh viện ở gần trường tôi.
rest|dt|rest|sự nghỉ ngơi|đọc đủ st||You need some rest.|Bạn cần nghỉ ngơi.
healthy|tt|ˈhelθi|khỏe mạnh|lưỡi giữa răng ở th|HEALTH·y|Vegetables keep you healthy.|Rau giúp bạn khỏe mạnh.
tired|tt|ˈtaɪərd|mệt|có rd ở cuối||I'm tired after work.|Tôi mệt sau giờ làm.
stomachache|dt|ˈstʌməkeɪk|đau bụng|hai chữ ch đều đọc là k|STOM·ach·ache|I have a stomachache.|Tôi bị đau bụng.
toothache|dt|ˈtuːθeɪk|đau răng|th không rung|TOOTH·ache|He has a bad toothache.|Anh ấy đau răng nặng.
cold|dt|koʊld|cảm lạnh|đọc đủ ld||I have a cold.|Tôi bị cảm lạnh.
nurse|dt|nɜːrs|y tá|cong lưỡi ở r||The nurse was very kind.|Cô y tá rất tốt bụng.
pharmacy|dt|ˈfɑːrməsi|nhà thuốc|ph đọc là f|PHAR·ma·cy|Is there a pharmacy near here?|Gần đây có nhà thuốc không?
appointment|dt|əˈpɔɪntmənt|lịch hẹn|nhấn âm hai|ap·POINT·ment|I have an appointment at three.|Tôi có lịch hẹn lúc ba giờ.
weight|dt|weɪt|cân nặng|gh câm, đọc giống wait||I want to lose some weight.|Tôi muốn giảm cân một chút.
hurt|đt|hɜːrt|đau, làm đau|quá khứ vẫn là hurt||My back hurts today.|Hôm nay lưng tôi đau.
exercise|đt|ˈeksərsaɪz|tập thể dục|s cuối đọc là z|EX·er·cise|You should exercise every day.|Bạn nên tập thể dục mỗi ngày.
sick|tt|sɪk|ốm, bệnh|i ngắn, giữ k cuối||She is sick today.|Hôm nay cô ấy ốm.`,
gram:`S + should + V|Khi khuyên ai nên làm gì.|You should see a doctor.|Bạn nên đi khám.
S + shouldn't + V|Khi khuyên không nên làm.|You shouldn't stay up late.|Bạn không nên thức khuya.
Should + S + V?|Khi hỏi xin lời khuyên.|Should I take this medicine?|Tôi có nên uống thuốc này không?
have + a + triệu chứng; ... hurts|Khi nói mình bị gì.|I have a fever. My back hurts.|Tôi bị sốt. Lưng tôi đau.`,
bad:'I drink medicine.|I take medicine.|Uống thuốc trong tiếng Anh dùng take.',
quiz:`You have a fever. You ___ go to work.|shouldn't/should/must|Khuyên không nên làm dùng shouldn't.
She should ___ a doctor.|see/sees/to see|Sau should là động từ nguyên mẫu, không s, không to.
I ___ a headache.|have/am/do|Nói triệu chứng bằng have a + tên triệu chứng.
___ this medicine twice a day.|Take/Drink/Eat|Uống thuốc luôn dùng take, dù là viên hay nước.
My feet ___.|hurt/hurts/are hurt|Feet số nhiều nên hurt không thêm s. Nói bị đau thì dùng hurt trực tiếp.
___ I stay home today?|Should/Am/Does|Xin lời khuyên thì đưa should lên đầu câu.`,
talk:`A|You look tired. What's wrong?|Trông bạn mệt. Sao vậy?
B|I have a headache and a sore throat.|Mình đau đầu và đau họng.
A|You should get some rest.|Bạn nên nghỉ ngơi.
B|You're right. Should I see a doctor?|Đúng vậy. Mình có nên đi khám không?
A|Yes, if you don't feel better tomorrow.|Có, nếu ngày mai vẫn chưa đỡ.
B|Okay. Thanks for your help.|Được. Cảm ơn bạn đã giúp.`,
reply:`What's wrong?|I have a sore throat./I'm right./It's my book.|What's wrong? hỏi bạn bị làm sao, trả lời bằng triệu chứng.
I don't feel well.|You should get some rest./Congratulations!/Well done!|Người khác mệt thì hỏi thăm hoặc khuyên bằng should.
Get well soon!|Thank you./You're welcome./Good job.|Lời chúc mau khỏe, chỉ cần cảm ơn.`,
sound:'Âm th không rung /θ/|Đặt đầu lưỡi giữa hai hàm răng, thổi hơi, không rung cổ họng. Không thay bằng t hoặc s. Chữ l trong should là câm: /ʃʊd/.|I think three healthy meals are enough.',
pairs:`think|θɪŋk|sink|sɪŋk
three|θriː|tree|triː
mouth|maʊθ|mouse|maʊs` },

{ vi:'Kế hoạch tương lai', en:'Future plans', g:'Will và be going to',
words:`plan|dt|plæn|kế hoạch|æ mở rộng||What's your plan for next year?|Năm sau bạn có kế hoạch gì?
goal|dt|ɡoʊl|mục tiêu|giữ l cuối||My goal is to speak well.|Mục tiêu của tôi là nói tốt.
dream|dt|driːm|ước mơ|đọc liền dr||His dream is to open a shop.|Ước mơ của anh ấy là mở cửa hàng.
future|dt|ˈfjuːtʃər|tương lai|t đọc là tʃ|FU·ture|Let's talk about the future.|Hãy nói về tương lai.
university|dt|ˌjuːnɪˈvɜːrsəti|đại học|nhấn âm ba|u·ni·VER·si·ty|I'm going to study at a university.|Tôi sẽ học đại học.
graduate|đt|ˈɡrædʒueɪt|tốt nghiệp|d đọc là dʒ|GRAD·u·ate|She will graduate next year.|Năm sau cô ấy sẽ tốt nghiệp.
decide|đt|dɪˈsaɪd|quyết định|nhấn âm hai|de·CIDE|I can't decide now.|Bây giờ tôi chưa quyết định được.
hope|đt|hoʊp|hy vọng|giữ p cuối||I hope you like it.|Tôi mong bạn thích nó.
save money|đt|seɪv ˈmʌni|tiết kiệm tiền|o đọc là ʌ|save·MON·ey|I'm going to save money.|Tôi sẽ tiết kiệm tiền.
probably|trt|ˈprɑːbəbli|có lẽ|nhấn âm đầu|PROB·a·bly|It will probably rain tomorrow.|Ngày mai có lẽ trời mưa.
career|dt|kəˈrɪr|sự nghiệp|nhấn âm hai|ca·REER|He wants a career in design.|Anh ấy muốn theo nghề thiết kế.
success|dt|səkˈses|thành công|cc đọc là ks|suc·CESS|Hard work brings success.|Chăm chỉ mang lại thành công.
apply|đt|əˈplaɪ|nộp đơn|nhấn âm hai|ap·PLY|I'm going to apply for this job.|Tôi sẽ nộp đơn xin việc này.
become|đt|bɪˈkʌm|trở thành|nhấn âm hai|be·COME|She wants to become a teacher.|Cô ấy muốn trở thành giáo viên.
improve|đt|ɪmˈpruːv|cải thiện|nhấn âm hai|im·PROVE|I want to improve my English.|Tôi muốn cải thiện tiếng Anh.
move|đt|muːv|chuyển nhà|o đọc là uː||We're going to move next month.|Tháng sau chúng tôi sẽ chuyển nhà.
choose|đt|tʃuːz|lựa chọn|quá khứ là chose||It's hard to choose.|Thật khó chọn.
tomorrow|trt|təˈmɑːroʊ|ngày mai|nhấn âm hai|to·MOR·row|I'll call you tomorrow.|Ngày mai tôi sẽ gọi cho bạn.
soon|trt|suːn|sớm thôi|uː dài||See you soon.|Hẹn sớm gặp lại.
possible|tt|ˈpɑːsəbl|có thể xảy ra|nhấn âm đầu|POS·si·ble|Anything is possible.|Mọi điều đều có thể.`,
gram:`be going to + V|Khi đã có kế hoạch từ trước, hoặc thấy dấu hiệu rõ sắp xảy ra.|I'm going to study design.|Tôi sẽ học thiết kế.
will + V|Khi vừa quyết định lúc nói, khi hứa, hoặc đoán theo ý kiến.|I'll help you.|Để tôi giúp bạn.
won't + V|Phủ định của will.|I won't forget.|Tôi sẽ không quên.
What are you going to + V?|Khi hỏi dự định của người khác.|What are you going to do?|Bạn định làm gì?`,
bad:'I will to go.|I will go.|Sau will là động từ nguyên mẫu, không có to.',
quiz:`We bought the tickets. We ___ Japan in May.|are going to visit/will to visit/visit to|Đã mua vé tức là có kế hoạch từ trước nên dùng be going to.
The phone is ringing. I ___ it.|will answer/am going to answer/answer|Quyết định ngay lúc nói thì dùng will.
She will ___ next year.|graduate/to graduate/graduates|Sau will là nguyên mẫu, không to, không s.
Look at those clouds! It ___ rain.|is going to/will/goes to|Có dấu hiệu trước mắt nên dùng be going to.
I promise I ___ late.|won't be/am not/don't be|Lời hứa dùng will; phủ định là won't + nguyên mẫu.
What ___ you going to do tomorrow?|are/do/will|Hỏi dự định: What + are + you + going to + V.`,
talk:`A|What are you going to do after graduation?|Tốt nghiệp xong bạn định làm gì?
B|I'm going to find a job and save money.|Mình định tìm việc và tiết kiệm tiền.
A|That's a good plan. Where will you live?|Kế hoạch hay đấy. Bạn sẽ sống ở đâu?
B|I'll probably stay in Taiwan.|Có lẽ mình sẽ ở lại Đài Loan.
A|I hope it works out.|Mình mong mọi việc suôn sẻ.
B|Thanks. I'll do my best.|Cảm ơn. Mình sẽ cố hết sức.`,
reply:`What are you going to do this weekend?|I'm going to visit a friend./I visited a friend./I visit friends always.|Hỏi dự định bằng going to thì trả lời cũng bằng going to.
I passed the interview!|Congratulations!/I'm sorry./Get well soon.|Người khác có tin vui thì chúc mừng bằng Congratulations.
This box is so heavy.|I'll help you./I'm going to help you last week./I helped.|Đề nghị giúp ngay lúc đó thì dùng I'll.`,
sound:"gonna và won't|going to + động từ khi nói nhanh thành gonna /ˈɡənə/, chỉ dùng khi nói. Trước địa điểm vẫn nói đủ: I'm going to Taipei. won't /woʊnt/ khác want /wɑːnt/.|I'm going to save money, and I won't give up.",
pairs:`won't|woʊnt|want|wɑːnt
goal|ɡoʊl|go|ɡoʊ
hope|hoʊp|hop|hɑːp` }
];
{ const cut=(s,k)=>s.split('\n').map(l=>{const c=l.split('|').map(x=>x.trim());return Object.fromEntries(k.map((n,i)=>[n,c[i]||'']))});
TOPICS.forEach((t,i)=>{ t.i=i;
  t.words=cut(t.words,['en','pos','ipa','vi','tip','syl','ex','exv']); t.words.forEach((w,j)=>{w.id=i+'-'+j;w.t=i});
  t.gram=cut(t.gram,['f','when','ex','vi']); t.bad=t.bad.split('|');
  t.quiz=cut(t.quiz,['q','o','why']); t.quiz.forEach((q,j)=>{q.id=i+'-'+j;q.o=q.o.split('/')});
  t.talk=cut(t.talk,['who','en','vi']);
  t.reply=cut(t.reply,['q','o','why']); t.reply.forEach((q,j)=>{q.id=i+'-'+j;q.o=q.o.split('/')});
  t.sound=t.sound.split('|'); t.pairs=cut(t.pairs,['a','ai','b','bi']);
}); }
