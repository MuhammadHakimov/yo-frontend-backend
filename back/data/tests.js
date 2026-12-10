// const tests = {
//   "HTML": [
//     {
//       "question": "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?",
//       "options": [
//         "<p>",
//         "<h1>",
//         "<div>",
//         "<span>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <h1> барои сарлавҳаи сатҳи якум истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?",
//       "options": [
//         "<p>",
//         "<h1>",
//         "<div>",
//         "<span>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <h1> барои сарлавҳаи сатҳи якум истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои параграф истифода мешавад?",
//       "options": [
//         "<text>",
//         "<p>",
//         "<paragraph>",
//         "<div>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <p> барои сохтани параграф истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сохтани пайванд истифода мешавад?",
//       "options": [
//         "<link>",
//         "<a>",
//         "<href>",
//         "<url>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <a> барои сохтани hyperlink истифода мешавад"
//     },
//     {
//       "question": "Кадом атрибут суроғаи пайвандро дар теги <a> муайян мекунад?",
//       "options": [
//         "src",
//         "link",
//         "href",
//         "url"
//       ],
//       "answer": 2,
//       "explanation": "Атрибути href суроғаи пайвандро муайян мекунад."
//     },
//     {
//       "question": "Кадом тег барои гузоштани тасвир истифода мешавад?",
//       "options": [
//         "<image>",
//         "<picture>",
//         "<img>",
//         "<src>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <img> барои нишон додани тасвир истифода мешавад."
//     },
//     {
//       "question": "Кадом атрибут роҳи тасвирро дар теги <img> муайян мекунад?",
//       "options": [
//         "href",
//         "src",
//         "path",
//         "url"
//       ],
//       "answer": 1,
//       "explanation": "Атрибути src роҳи файл ё URL-и тасвирро муайян мекунад."
//     },
//     {
//       "question": "Кадом тег барои рӯйхати номунтазам истифода мешавад?",
//       "options": [
//         "<ol>",
//         "<list>",
//         "<ul>",
//         "<li>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <ul> барои сохтани рӯйхати номунтазам истифода мешавад."
//     },
//     {
//       "question": "Кадом тег як элементи рӯйхатро муайян мекунад?",
//       "options": [
//         "<item>",
//         "<li>",
//         "<ul>",
//         "<list>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <li> барои ҳар як элементи рӯйхат истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои рӯйхати рақамдор истифода мешавад?",
//       "options": [
//         "<ul>",
//         "<li>",
//         "<ol>",
//         "<list>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <ol> рӯйхати тартибдодашуда ё рақамдор месозад."
//     },
//     {
//       "question": "Кадом тег барои гузоштани сарлавҳаи сатҳи дуюм истифода мешавад?",
//       "options": [
//         "<h1>",
//         "<h2>",
//         "<h3>",
//         "<head>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <h2> барои сарлавҳаи сатҳи дуюм истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои гузоштани хати нав истифода мешавад?",
//       "options": [
//         "<break>",
//         "<newline>",
//         "<br>",
//         "<line>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <br> барои гузаштан ба сатри нав истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сохтани хатти уфуқӣ истифода мешавад?",
//       "options": [
//         "<line>",
//         "<hr>",
//         "<border>",
//         "<horizontal>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <hr> хатти уфуқиро дар саҳифа нишон медиҳад."
//     },
//     {
//       "question": "Кадом тег қисми асосии намоишшавандаи HTML-ро дар бар мегирад?",
//       "options": [
//         "<head>",
//         "<html>",
//         "<body>",
//         "<main>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <body> мундариҷаи асосии намоишшавандаи саҳифаро дар бар мегирад."
//     },
//     {
//       "question": "Кадом тег маълумоти мета ва пайвастҳои CSS-ро дар бар мегирад?",
//       "options": [
//         "<body>",
//         "<head>",
//         "<meta>",
//         "<info>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <head> маълумоти техникӣ, title, meta ва пайвастҳои stylesheet-ро нигоҳ медорад."
//     },
//     {
//       "question": "Кадом тег унвони саҳифаро дар tab-и браузер нишон медиҳад?",
//       "options": [
//         "<name>",
//         "<title>",
//         "<caption>",
//         "<header>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <title> номи саҳифаро дар tab-и браузер муайян мекунад."
//     },
//     {
//       "question": "Кадом декларация нишон медиҳад, ки ҳуҷҷат HTML5 мебошад?",
//       "options": [
//         "<html5>",
//         "<doctype html>",
//         "<!DOCTYPE html>",
//         "<HTML5>"
//       ],
//       "answer": 2,
//       "explanation": "Декларацияи <!DOCTYPE html> барои нишон додани HTML5 истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сохтани ҷадвал истифода мешавад?",
//       "options": [
//         "<table>",
//         "<tab>",
//         "<grid>",
//         "<td>"
//       ],
//       "answer": 0,
//       "explanation": "Теги <table> барои сохтани ҷадвал истифода мешавад."
//     },
//     {
//       "question": "Кадом тег як сатри ҷадвалро муайян мекунад?",
//       "options": [
//         "<td>",
//         "<tr>",
//         "<row>",
//         "<table-row>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <tr> як сатри ҷадвалро муайян мекунад."
//     },
//     {
//       "question": "Кадом тег ячейкаи одии ҷадвалро муайян мекунад?",
//       "options": [
//         "<cell>",
//         "<th>",
//         "<td>",
//         "<data>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <td> барои ячейкаи одии ҷадвал истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сарлавҳаи сутуни ҷадвал истифода мешавад?",
//       "options": [
//         "<thead>",
//         "<th>",
//         "<header>",
//         "<td>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <th> барои ячейкаи сарлавҳаи ҷадвал истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сохтани форма истифода мешавад?",
//       "options": [
//         "<input>",
//         "<form>",
//         "<fieldset>",
//         "<data>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <form> барои сохтани формаи HTML истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои майдони воридкунии маълумот истифода мешавад?",
//       "options": [
//         "<input>",
//         "<text>",
//         "<field>",
//         "<enter>"
//       ],
//       "answer": 0,
//       "explanation": "Теги <input> барои гирифтани маълумот аз корбар истифода мешавад."
//     },
//     {
//       "question": "Кадом type барои ворид кардани парол истифода мешавад?",
//       "options": [
//         "type=\"text\"",
//         "type=\"password\"",
//         "type=\"secret\"",
//         "type=\"hidden-password\""
//       ],
//       "answer": 1,
//       "explanation": "type=\"password\" матни воридшавандаро ҳамчун парол нишон медиҳад."
//     },
//     {
//       "question": "Кадом тег барои тугма истифода мешавад?",
//       "options": [
//         "<click>",
//         "<button>",
//         "<btn>",
//         "<input-button>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <button> барои сохтани тугма истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои интихоби як ё якчанд вариант истифода мешавад?",
//       "options": [
//         "<select>",
//         "<option>",
//         "<choice>",
//         "<dropdown>"
//       ],
//       "answer": 0,
//       "explanation": "Теги <select> барои сохтани рӯйхати интихобӣ истифода мешавад."
//     },
//     {
//       "question": "Кадом тег варианти дохили <select>-ро муайян мекунад?",
//       "options": [
//         "<choice>",
//         "<option>",
//         "<item>",
//         "<select-item>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <option> як варианти интихобшавандаро дар <select> муайян мекунад."
//     },
//     {
//       "question": "Кадом тег барои қисми асосии мустақили мундариҷа истифода мешавад?",
//       "options": [
//         "<section>",
//         "<main>",
//         "<content>",
//         "<article-main>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <main> мундариҷаи асосии ҳуҷҷатро муайян мекунад."
//     },
//     {
//       "question": "Кадом тег барои мундариҷаи мустақил, мисли мақола ё пост, истифода мешавад?",
//       "options": [
//         "<article>",
//         "<post>",
//         "<content>",
//         "<section-post>"
//       ],
//       "answer": 0,
//       "explanation": "Теги <article> барои мундариҷаи мустақил, масалан мақола ё пост, истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои қисми мавзӯии ҳуҷҷат истифода мешавад?",
//       "options": [
//         "<part>",
//         "<section>",
//         "<area>",
//         "<group>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <section> барои гурӯҳбандии мундариҷаи марбут ба як мавзӯъ истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои қисми поёнии саҳифа истифода мешавад?",
//       "options": [
//         "<bottom>",
//         "<footer>",
//         "<end>",
//         "<down>"
//       ],
//       "answer": 1,
//       "explanation": "Теги <footer> барои қисми поёнии саҳифа ё як бахш истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?",
//       "options": [
//         "<p>",
//         "<h1>",
//         "<div>",
//         "<span>"
//       ],
//       "answer": 1,
//       "explanation": "Теги h1 барои сарлавҳаи сатҳи якум истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои параграф истифода мешавад?",
//       "options": [
//         "<text>",
//         "<paragraph>",
//         "<p>",
//         "<title>"
//       ],
//       "answer": 2,
//       "explanation": "Теги p барои навиштани параграф истифода мешавад."
//     },
//     {
//       "question": "Кадом тег барои сохтани пайванд истифода мешавад?",
//       "options": [
//         "<a>",
//         "<link>",
//         "<href>",
//         "<url>"
//       ],
//       "answer": 0,
//       "explanation": "Теги a барои сохтани пайванд истифода мешавад."
//     },
//     {
//       "question": "Кадом атрибут суроғаи пайвандро муайян мекунад?",
//       "options": [
//         "src",
//         "href",
//         "alt",
//         "link"
//       ],
//       "answer": 1,
//       "explanation": "Атрибути href суроғаи пайвандро нигоҳ медорад."
//     },
//     {
//       "question": "Кадом тег барои гузоштани тасвир истифода мешавад?",
//       "options": [
//         "<image>",
//         "<picture>",
//         "<img>",
//         "<photo>"
//       ],
//       "answer": 2,
//       "explanation": "Теги img барои нишон додани тасвир истифода мешавад."
//     },
//     {
//       "question": "Кадом атрибут матни ивазкунандаи тасвирро муайян мекунад?",
//       "options": [
//         "alt",
//         "title",
//         "text",
//         "description"
//       ],
//       "answer": 0,
//       "explanation": "Атрибути alt матни алтернативии тасвирро муайян мекунад."
//     },
//     {
//       "question": "Кадом тег барои рӯйхати рақамдор истифода мешавад?",
//       "options": [
//         "<ul>",
//         "<li>",
//         "<ol>",
//         "<list>"
//       ],
//       "answer": 2,
//       "explanation": "Теги ol рӯйхати рақамдор месозад."
//     },
//     {
//       "question": "Кадом тег барои сатри нави матн истифода мешавад?",
//       "options": [
//         "<break>",
//         "<br>",
//         "<newline>",
//         "<hr>"
//       ],
//       "answer": 1,
//       "explanation": "Теги br сатри нав месозад."
//     }
//   ],
//   "CSS": [
//     {
//       "question": "CSS барои чӣ истифода мешавад?",
//       "options": [
//         "Барои дизайн ва намуди вебсайт",
//         "Барои сохтани базаи маълумот",
//         "Барои сохтани сервер",
//         "Барои насби Windows"
//       ],
//       "answer": 0,
//       "explanation": "CSS намуди элементҳои HTML-ро муайян мекунад."
//     },
//     {
//       "question": "Кадом property ранги матнро тағйир медиҳад?",
//       "options": [
//         "background",
//         "color",
//         "font-size",
//         "display"
//       ],
//       "answer": 1,
//       "explanation": "Property color ранги матнро муайян мекунад."
//     },
//     {
//       "question": "Кадом property ранги заминаро тағйир медиҳад?",
//       "options": [
//         "background-color",
//         "text-color",
//         "color-bg",
//         "bg"
//       ],
//       "answer": 0,
//       "explanation": "background-color ранги заминаи элементро муайян мекунад."
//     },
//     {
//       "question": "Кадом property андозаи матнро тағйир медиҳад?",
//       "options": [
//         "font-style",
//         "text-size",
//         "font-size",
//         "size"
//       ],
//       "answer": 2,
//       "explanation": "font-size андозаи матнро муайян мекунад."
//     },
//     {
//       "question": "Кадом display элементҳоро ба flex container табдил медиҳад?",
//       "options": [
//         "block",
//         "inline",
//         "flex",
//         "none"
//       ],
//       "answer": 2,
//       "explanation": "display: flex элементро ба flex container табдил медиҳад."
//     },
//     {
//       "question": "Кадом property фосилаи дохилии элементро муайян мекунад?",
//       "options": [
//         "margin",
//         "padding",
//         "gap",
//         "space"
//       ],
//       "answer": 1,
//       "explanation": "padding фосилаи дохили border-и элементро муайян мекунад."
//     },
//     {
//       "question": "Кадом property фосилаи берунии элементро муайян мекунад?",
//       "options": [
//         "padding",
//         "border",
//         "margin",
//         "outside"
//       ],
//       "answer": 2,
//       "explanation": "margin фосилаи берунии элементро муайян мекунад."
//     },
//     {
//       "question": "Кадом property кунҷҳои элементро гирд мекунад?",
//       "options": [
//         "border-radius",
//         "radius",
//         "corner",
//         "round"
//       ],
//       "answer": 0,
//       "explanation": "border-radius кунҷҳои элементро гирд мекунад."
//     },
//     {
//       "question": "Кадом property ғафсии ҳарфи матнро муайян мекунад?",
//       "options": [
//         "font-weight",
//         "font-bold",
//         "text-weight",
//         "weight"
//       ],
//       "answer": 0,
//       "explanation": "font-weight ғафсии матнро муайян мекунад."
//     },
//     {
//       "question": "CSS ихтисораи чӣ аст?",
//       "options": [
//         "Creative Style System",
//         "Cascading Style Sheets",
//         "Computer Style Syntax",
//         "Colorful Style Sheets"
//       ],
//       "answer": 1,
//       "explanation": "CSS маънои Cascading Style Sheets дорад."
//     },
//     {
//       "question": "CSS барои чӣ истифода мешавад?",
//       "options": [
//         "Барои дизайн ва намуди вебсайт",
//         "Барои сохтани базаи маълумот",
//         "Барои сохтани сервер",
//         "Барои насби Windows"
//       ],
//       "answer": 0,
//       "explanation": "CSS намуди элементҳои HTML-ро муайян мекунад."
//     },
//     {
//       "question": "Кӯтоҳшудаи калимаи CSS чист?",
//       "options": [
//         "Creative Style Sheets",
//         "Cascading Style Sheets",
//         "Computer Style Sheets",
//         "Colorful Style Sheets"
//       ],
//       "answer": 1,
//       "explanation": "CSS маънои Cascading Style Sheets (Ҷадвалҳои сабкҳои пайдарпай)-ро дорад."
//     },
//     {
//       "question": "Кадом теги HTML барои пайваст кардани файли берунаи CSS истифода мешавад?",
//       "options": [
//         "<script>",
//         "<style>",
//         "<link>",
//         "<css>"
//       ],
//       "answer": 2,
//       "explanation": "Теги <link rel=\"stylesheet\" href=\"style.css\"> барои пайваст кардани файли CSS хизмат мекунад."
//     },
//     {
//       "question": "Синфро (Class) дар CSS чӣ гуна интихоб мекунанд?",
//       "options": [
//         "Бо истифода аз нуқта (.)",
//         "Бо истифода аз реш (#)",
//         "Бо истифода аз ситорача (*)",
//         "Бо истифода аз доллар ($)"
//       ],
//       "answer": 0,
//       "explanation": "Селектори class дар CSS бо нуқта оғоз меёбад, масалан: .my-class."
//     },
//     {
//       "question": "Идентификаторро (ID) дар CSS чӣ гуна интихоб мекунанд?",
//       "options": [
//         "Бо истифода аз нуқта (.)",
//         "Бо истифода аз реш (#)",
//         "Бо истифода аз аломати @",
//         "Бо истифода аз дефис (-)"
//       ],
//       "answer": 1,
//       "explanation": "Селектори ID дар CSS бо аломати реш оғоз меёбад, масалан: #my-id."
//     },
//     {
//       "question": "Кадом хосият (property) барои тағйир додани ранги матн истифода мешавад?",
//       "options": [
//         "text-color",
//         "font-color",
//         "color",
//         "background-color"
//       ],
//       "answer": 2,
//       "explanation": "Хосияти 'color' барои муайян кардани ранги матн хизмат мекунад."
//     },
//     {
//       "question": "Кадом хосият барои тағйир додани ранги фони (background) элемент истифода мешавад?",
//       "options": [
//         "color",
//         "bg-color",
//         "background-color",
//         "fill-color"
//       ],
//       "answer": 2,
//       "explanation": "Хосияти 'background-color' барои гузоштани ранги фон хизмат мекунад."
//     },
//     {
//       "question": "Кадом хосият андозаи шрифтро тағйир медиҳад?",
//       "options": [
//         "font-size",
//         "text-size",
//         "font-style",
//         "text-style"
//       ],
//       "answer": 0,
//       "explanation": "Андозаи шрифт бо хосияти 'font-size' танзим карда мешавад."
//     },
//     {
//       "question": "Барои ғафс кардани матн (bold) кадом хосият истифода мешавад?",
//       "options": [
//         "font-weight: bold;",
//         "font-style: bold;",
//         "text-decoration: bold;",
//         "text-transform: bold;"
//       ],
//       "answer": 0,
//       "explanation": "Хосияти 'font-weight: bold;' барои ғафс кардани ҳарфҳо истифода мешавад."
//     },
//     {
//       "question": "Кадом хосият барои хати зери матнро гирифтан ё илова кардан истифода мешавад?",
//       "options": [
//         "text-style",
//         "text-decoration",
//         "font-style",
//         "text-align"
//       ],
//       "answer": 1,
//       "explanation": "Хосияти 'text-decoration: underline;' хати зери матн ва 'text-decoration: none;' хатро пинҳон мекунад."
//     },
//     {
//       "question": "Фосилаи дохилии (padding) элементро кадом хосият танзим мекунад?",
//       "options": [
//         "margin",
//         "padding",
//         "border",
//         "spacing"
//       ],
//       "answer": 1,
//       "explanation": "Padding ин фосилаи байни мундариҷа (content) ва чаҳорчӯбаи (border) элемент мебошад."
//     },
//     {
//       "question": "Фосилаи берунаи (margin) элементро кадом хосият танзим мекунад?",
//       "options": [
//         "padding",
//         "margin",
//         "outline",
//         "border"
//       ],
//       "answer": 1,
//       "explanation": "Margin ин фосилаи берун аз чаҳорчӯбаи (border) элемент мебошад."
//     },
//     {
//       "question": "Синтаксиси дурусти навиштани шарҳ (comment) дар CSS кадом аст?",
//       "options": [
//         "// ин шарҳ аст",
//         "<!-- ин шарҳ аст -->",
//         "/* ин шарҳ аст */",
//         "' ин шарҳ аст"
//       ],
//       "answer": 2,
//       "explanation": "Шарҳҳо дар CSS байни /* ва */ навишта мешаванд."
//     },
//     {
//       "question": "Агар хоҳем, ки ҳамаи пайвандҳо (links) бе хати зерин бошанд, чӣ менависем?",
//       "options": [
//         "a { text-decoration: none; }",
//         "a { text-link: none; }",
//         "a { underline: none; }",
//         "a { font-style: no-underline; }"
//       ],
//       "answer": 0,
//       "explanation": "'text-decoration: none;' хати зери алоқаҳоро нобуд мекунад."
//     },
//     {
//       "question": "Кадом хосият барои равшании (шаффофият)-и элемент масъул аст?",
//       "options": [
//         "visibility",
//         "opacity",
//         "display",
//         "filter"
//       ],
//       "answer": 1,
//       "explanation": "Хосияти 'opacity' дараҷаи шаффофияти элементро аз 0.0 то 1.0 муайян мекунад."
//     },
//     {
//       "question": "Барои моил (курсив) кардани матн кадом хосият истифода мешавад?",
//       "options": [
//         "font-weight: italic;",
//         "font-style: italic;",
//         "text-transform: italic;",
//         "font-variant: italic;"
//       ],
//       "answer": 1,
//       "explanation": "Хосияти 'font-style: italic;' барои курсив кардани матн истифода мешавад."
//     },
//     {
//       "question": "Кадом хосият барои сохтани чаҳорчӯба (рамка) атрофи элемент истифода мешавад?",
//       "options": [
//         "outline",
//         "border",
//         "padding",
//         "margin"
//       ],
//       "answer": 1,
//       "explanation": "Хосияти 'border' чаҳорчӯбаи элементро танзим мекунад."
//     },
//     {
//       "question": "Кадом қимати хосияти 'position' элементро нисбат ба тирезаи браузер беҳаракат мекунад?",
//       "options": [
//         "relative",
//         "absolute",
//         "fixed",
//         "static"
//       ],
//       "answer": 2,
//       "explanation": "'position: fixed;' элементро дар як ҷои экран маҳкам мекунад, ҳатто ҳангоми прокрутка."
//     },
//     {
//       "question": "Кадом селектор ба ҳамаи элементҳои саҳифа татбиқ мегардад?",
//       "options": [
//         "#",
//         ".",
//         "*",
//         "all"
//       ],
//       "answer": 2,
//       "explanation": "Селектори универсалии '*' ба ҳамаи элементҳо дахл дорад."
//     },
//     {
//       "question": "Кадом хосият навъи гардиши курссорро (сичқонча)-ро ҳангоми овардан ба болои элемент тағйир медиҳад?",
//       "options": [
//         "mouse-pointer",
//         "cursor",
//         "pointer-style",
//         "hover"
//       ],
//       "answer": 1,
//       "explanation": "Хосияти 'cursor' (масалан: 'cursor: pointer;') намуди тирчаи сичқончаро тағйир медиҳад."
//     },
//     {
//       "question": "Кадом хосият сарҳадҳои ҷадвалро (table borders) ба ҳам мепайвандад?",
//       "options": [
//         "border-spacing: collapse;",
//         "border-collapse: collapse;",
//         "table-border: single;",
//         "border-style: join;"
//       ],
//       "answer": 1,
//       "explanation": "'border-collapse: collapse;' ду хати сарҳади ҷадвалро ба як хат табдил медиҳад."
//     },
//     {
//       "question": "Кадом псевдокласс ҳангоми гузоштани тирчаи сичқонча ба болои элемент фаъол мешавад?",
//       "options": [
//         ":active",
//         ":hover",
//         ":focus",
//         ":visited"
//       ],
//       "answer": 1,
//       "explanation": "Псевдокласси ':hover' ҳангоми болои элемент овардани курсор кор мекунад."
//     },
//     {
//       "question": "Кадом хосият барои пинҳон кардани элемент истифода мешавад, ба тавре ки ҷои он холӣ намонад?",
//       "options": [
//         "visibility: hidden;",
//         "display: none;",
//         "opacity: 0;",
//         "position: absolute;"
//       ],
//       "answer": 1,
//       "explanation": "'display: none;' элементро пурра аз сохтор пинҳон мекунад ва ҷои онро мепӯшонад."
//     },
//     {
//       "question": "Кадом хосият элементро пинҳон мекунад, вале ҷои онро дар саҳифа нигоҳ медорад?",
//       "options": [
//         "display: none;",
//         "visibility: hidden;",
//         "opacity: 0;",
//         "background: transparent;"
//       ],
//       "answer": 1,
//       "explanation": "'visibility: hidden;' элементро ноаён мекунад, аммо ҷои ишғолкардааш холӣ мемонад."
//     },
//     {
//       "question": "Хосияти 'z-index' барои чӣ истифода мешавад?",
//       "options": [
//         "Барои танзими пайдарпайии қабатҳои элементҳо (stack order)",
//         "Барои масштаби элемент",
//         "Барои гардонидани элемент (rotate)",
//         "Барои муайян кардани васеъгии элемент"
//       ],
//       "answer": 0,
//       "explanation": "z-index муайян мекунад, кадом элемент дар болои кадоми дигар қарор мегирад."
//     },
//     {
//       "question": "Кадом хосият барои рост кардани матн (дар марказ, ба чап, ба рост) хизмат мекунад?",
//       "options": [
//         "text-align",
//         "vertical-align",
//         "text-indent",
//         "font-align"
//       ],
//       "answer": 0,
//       "explanation": "'text-align' матнро ба чап (left), ба рост (right) ё ба марказ (center) баробар мекунад."
//     },
//     {
//       "question": "Кадом хосияти Flexbox барои ҷойгиркунии элементҳо дар меҳвари асосӣ истифода мешавад?",
//       "options": [
//         "align-items",
//         "justify-content",
//         "flex-direction",
//         "align-content"
//       ],
//       "answer": 1,
//       "explanation": "'justify-content' элементҳои flex-ро дар меҳвари асосӣ (main axis) ҷойгир мекунад."
//     },
//     {
//       "question": "Кадом хосияти CSS барои мудаввар кардани кунҷҳои (кунҷҳои мудаввар) элемент истифода мешавад?",
//       "options": [
//         "border-corner",
//         "border-radius",
//         "box-shadow",
//         "corner-shape"
//       ],
//       "answer": 1,
//       "explanation": "'border-radius' кунҷҳои рамкаро ҳамвор ва мудаввар мекунад."
//     },
//     {
//       "question": "Кадом технологияи CSS барои сохтани сеткаҳои 2-ченака (сутунҳо ва сатрҳо) истифода мешавад?",
//       "options": [
//         "Flexbox",
//         "CSS Grid",
//         "Float",
//         "Positioning"
//       ],
//       "answer": 1,
//       "explanation": "CSS Grid барои сохтани сохторҳои мураккаби дученака (Grid layout) хизмат мекунад."
//     },
//     {
//       "question": "Барои мутобиқ сохтани вебсайт ба экранҳои гуногун (responsive design) кадом восита истифода мешавад?",
//       "options": [
//         "@media queries",
//         "@keyframes",
//         "@import",
//         "@font-face"
//       ],
//       "answer": 0,
//       "explanation": "Директиваи '@media' имкон медиҳад, ки CSS вобаста ба андозаи экрани корбар тағйир ёбад."
//     }
//   ],
//   "Tailwind": [
//     {
//       "question": "Tailwind CSS чист?",
//       "options": [
//         "JavaScript framework",
//         "Utility-first CSS framework",
//         "Базаи маълумот",
//         "Забони барномасозӣ"
//       ],
//       "answer": 1,
//       "explanation": "Tailwind CSS framework-и utility-first барои навиштани CSS мебошад."
//     },
//     {
//       "question": "Кадом синф барои ранги заминаи сурх истифода мешавад?",
//       "options": [
//         "bg-red",
//         "bg-red-500",
//         "background-red",
//         "color-red"
//       ],
//       "answer": 1,
//       "explanation": "Дар Tailwind синфҳои ранг бо намунаи bg-{color}-{shade} навишта мешаванд, масалан bg-red-500."
//     },
//     {
//       "question": "Кадом синф барои марказонидани матн истифода мешавад?",
//       "options": [
//         "text-center",
//         "center-text",
//         "align-center",
//         "text-middle"
//       ],
//       "answer": 0,
//       "explanation": "Синфи text-center матнро дар маркази элемент ҷойгир мекунад."
//     },
//     {
//       "question": "Кадом синф барои эҷоди Flexbox истифода мешавад?",
//       "options": [
//         "display-flex",
//         "flex",
//         "d-flex",
//         "flexbox"
//       ],
//       "answer": 1,
//       "explanation": "Синфи flex элементро ба контейнери Flexbox табдил медиҳад."
//     },
//     {
//       "question": "Кадом синф барои фосилаи дохилӣ (padding) аз ҳама тарафҳо истифода мешавад?",
//       "options": [
//         "p-4",
//         "m-4",
//         "px-4",
//         "py-4"
//       ],
//       "answer": 0,
//       "explanation": "p-4 ба ҳама тарафҳо padding илова мекунад (1rem)."
//     },
//     {
//       "question": "Кадом синф барои фосилаи беруна (margin) аз боло истифода мешавад?",
//       "options": [
//         "mt-4",
//         "mb-4",
//         "ml-4",
//         "mr-4"
//       ],
//       "answer": 0,
//       "explanation": "mt-4 маънои margin-top: 1rem аст."
//     },
//     {
//       "question": "Кадом префикс барои ҳолати hover истифода мешавад?",
//       "options": [
//         "hover:",
//         "onhover:",
//         "h:",
//         "mouse:"
//       ],
//       "answer": 0,
//       "explanation": "Префикси hover: синфро танҳо ҳангоми hover фаъол мекунад, масалан hover:bg-blue-500."
//     },
//     {
//       "question": "Кадом синф барои эҷоди Grid истифода мешавад?",
//       "options": [
//         "grid",
//         "display-grid",
//         "d-grid",
//         "css-grid"
//       ],
//       "answer": 0,
//       "explanation": "Синфи grid элементро ба контейнери CSS Grid табдил медиҳад."
//     },
//     {
//       "question": "Кадом синф барои 3 сутун дар Grid истифода мешавад?",
//       "options": [
//         "grid-cols-3",
//         "cols-3",
//         "grid-3",
//         "columns-3"
//       ],
//       "answer": 0,
//       "explanation": "grid-cols-3 се сутунро дар контейнери Grid эҷод мекунад."
//     },
//     {
//       "question": "Кадом синф барои андозаи шрифти калон истифода мешавад?",
//       "options": [
//         "text-lg",
//         "font-large",
//         "size-lg",
//         "text-big"
//       ],
//       "answer": 0,
//       "explanation": "text-lg андозаи шрифтро калонтар мекунад (1.125rem)."
//     },
//     {
//       "question": "Кадом синф барои ғафсии шрифт (bold) истифода мешавад?",
//       "options": [
//         "font-bold",
//         "text-bold",
//         "bold",
//         "weight-bold"
//       ],
//       "answer": 0,
//       "explanation": "font-bold вазни шрифтро ба 700 мегузорад."
//     },
//     {
//       "question": "Кадом синф барои пинҳон кардани элемент истифода мешавад?",
//       "options": [
//         "hidden",
//         "display-none",
//         "invisible",
//         "none"
//       ],
//       "answer": 0,
//       "explanation": "hidden элементро бо display: none пинҳон мекунад."
//     },
//     {
//       "question": "Кадом синф барои намоиш додани элемент ҳамчун блок истифода мешавад?",
//       "options": [
//         "block",
//         "d-block",
//         "display-block",
//         "show-block"
//       ],
//       "answer": 0,
//       "explanation": "block элементро ба display: block табдил медиҳад."
//     },
//     {
//       "question": "Кадом префикс барои экранҳои калон (lg) истифода мешавад?",
//       "options": [
//         "lg:",
//         "large:",
//         "l:",
//         "big:"
//       ],
//       "answer": 0,
//       "explanation": "lg: синфро аз андозаи 1024px боло фаъол мекунад."
//     },
//     {
//       "question": "Кадом синф барои ранги матни сафед истифода мешавад?",
//       "options": [
//         "text-white",
//         "color-white",
//         "font-white",
//         "white-text"
//       ],
//       "answer": 0,
//       "explanation": "text-white ранги матнро сафед мекунад."
//     },
//     {
//       "question": "Кадом синф барои кунҷҳои мудаввар истифода мешавад?",
//       "options": [
//         "rounded",
//         "border-radius",
//         "round",
//         "curve"
//       ],
//       "answer": 0,
//       "explanation": "rounded кунҷҳои элементро мудаввар мекунад (0.25rem)."
//     },
//     {
//       "question": "Кадом синф барои соя (shadow) истифода мешавад?",
//       "options": [
//         "shadow",
//         "box-shadow",
//         "drop-shadow",
//         "shade"
//       ],
//       "answer": 0,
//       "explanation": "shadow ба элемент сояи оддӣ илова мекунад."
//     },
//     {
//       "question": "Кадом синф барои паҳнои пурра (100%) истифода мешавад?",
//       "options": [
//         "w-full",
//         "width-full",
//         "w-100",
//         "full-width"
//       ],
//       "answer": 0,
//       "explanation": "w-full паҳнои элементро 100% мекунад."
//     },
//     {
//       "question": "Кадом синф барои баландии пурра (100%) истифода мешавад?",
//       "options": [
//         "h-full",
//         "height-full",
//         "h-100",
//         "full-height"
//       ],
//       "answer": 0,
//       "explanation": "h-full баландии элементро 100% мекунад."
//     },
//     {
//       "question": "Кадом синф барои ҷойгиркунии элементҳо дар маркази Flexbox истифода мешавад?",
//       "options": [
//         "justify-center",
//         "items-center",
//         "content-center",
//         "center"
//       ],
//       "answer": 0,
//       "explanation": "justify-center элементҳоро дар меҳвари асосӣ марказонӣ мекунад."
//     },
//     {
//       "question": "Кадом синф барои марказонидани элементҳо дар меҳвари амудӣ истифода мешавад?",
//       "options": [
//         "items-center",
//         "justify-center",
//         "align-center",
//         "vertical-center"
//       ],
//       "answer": 0,
//       "explanation": "items-center элементҳоро дар меҳвари амудӣ марказонӣ мекунад."
//     },
//     {
//       "question": "Кадом синф барои фосилаи уфуқӣ байни элементҳои Flex истифода мешавад?",
//       "options": [
//         "space-x-4",
//         "gap-x-4",
//         "mx-4",
//         "px-4"
//       ],
//       "answer": 0,
//       "explanation": "space-x-4 байни элементҳои ҳамсоя дар меҳвари уфуқӣ фосила мегузорад."
//     },
//     {
//       "question": "Кадом синф барои ҳолати focus истифода мешавад?",
//       "options": [
//         "focus:",
//         "onfocus:",
//         "f:",
//         "active:"
//       ],
//       "answer": 0,
//       "explanation": "Префикси focus: синфро ҳангоми focus фаъол мекунад."
//     },
//     {
//       "question": "Кадом синф барои ранги марз (border) истифода мешавад?",
//       "options": [
//         "border-gray-300",
//         "border-color-gray",
//         "b-gray-300",
//         "border-gray"
//       ],
//       "answer": 0,
//       "explanation": "border-{color}-{shade} ранги марзро муайян мекунад."
//     },
//     {
//       "question": "Кадом синф барои ғафсии марз истифода мешавад?",
//       "options": [
//         "border-2",
//         "border-width-2",
//         "b-2",
//         "thickness-2"
//       ],
//       "answer": 0,
//       "explanation": "border-2 ғафсии марзро 2px мекунад."
//     },
//     {
//       "question": "Кадом синф барои ҳолати dark mode истифода мешавад?",
//       "options": [
//         "dark:",
//         "night:",
//         "theme-dark:",
//         "black:"
//       ],
//       "answer": 0,
//       "explanation": "Префикси dark: синфро танҳо дар ҳолати торик фаъол мекунад."
//     },
//     {
//       "question": "Кадом синф барои маҳдуд кардани паҳно истифода мешавад?",
//       "options": [
//         "max-w-md",
//         "width-max-md",
//         "w-max-md",
//         "limit-w-md"
//       ],
//       "answer": 0,
//       "explanation": "max-w-md паҳнои максималиро ба андозаи medium маҳдуд мекунад."
//     },
//     {
//       "question": "Кадом синф барои ҷойгиркунии мутлақ (absolute) истифода мешавад?",
//       "options": [
//         "absolute",
//         "position-absolute",
//         "pos-abs",
//         "abs"
//       ],
//       "answer": 0,
//       "explanation": "absolute элементро бо position: absolute ҷойгир мекунад."
//     },
//     {
//       "question": "Кадом синф барои z-index баланд истифода мешавад?",
//       "options": [
//         "z-50",
//         "z-index-50",
//         "layer-50",
//         "depth-50"
//       ],
//       "answer": 0,
//       "explanation": "z-50 z-index-ро ба 50 мегузорад."
//     },
//     {
//       "question": "Кадом файл барои танзимоти фармоишии Tailwind истифода мешавад?",
//       "options": [
//         "tailwind.config.js",
//         "config.css",
//         "tailwind.js",
//         "settings.json"
//       ],
//       "answer": 0,
//       "explanation": "tailwind.config.js файли асосии танзимоти фармоишии Tailwind аст."
//     },
//     {
//       "question": "Tailwind CSS чист?",
//       "options": [
//         "JavaScript framework",
//         "Utility-first CSS framework",
//         "Базаи маълумот",
//         "Забони барномасозӣ"
//       ],
//       "answer": 1,
//       "explanation": "Tailwind CSS framework-и utility-first барои навиштани CSS мебошад."
//     },
//     {
//       "question": "Кадом class ранги заминаро кабуд мекунад?",
//       "options": [
//         "text-blue-500",
//         "bg-blue-500",
//         "blue-background",
//         "background-blue"
//       ],
//       "answer": 1,
//       "explanation": "Class-и bg-blue-500 ранги заминаро муайян мекунад."
//     },
//     {
//       "question": "Кадом class ранги матнро муайян мекунад?",
//       "options": [
//         "bg-red-500",
//         "font-red-500",
//         "text-red-500",
//         "color-red-500"
//       ],
//       "answer": 2,
//       "explanation": "Class-и text-red-500 ранги матнро сурх мекунад."
//     },
//     {
//       "question": "Кадом class padding-и миёна медиҳад?",
//       "options": [
//         "m-4",
//         "p-4",
//         "gap-4",
//         "space-4"
//       ],
//       "answer": 1,
//       "explanation": "p-4 padding-и дохилиро муайян мекунад."
//     },
//     {
//       "question": "Кадом class margin медиҳад?",
//       "options": [
//         "p-4",
//         "m-4",
//         "border-4",
//         "w-4"
//       ],
//       "answer": 1,
//       "explanation": "m-4 барои margin истифода мешавад."
//     },
//     {
//       "question": "Кадом class display: flex-ро фаъол мекунад?",
//       "options": [
//         "flex",
//         "display-flex",
//         "d-flex",
//         "box-flex"
//       ],
//       "answer": 0,
//       "explanation": "Class-и flex display: flex-ро фаъол мекунад."
//     },
//     {
//       "question": "Кадом class матнро калон ва ғафс мекунад?",
//       "options": [
//         "text-small",
//         "font-bold text-2xl",
//         "bold-large",
//         "text-big"
//       ],
//       "answer": 1,
//       "explanation": "font-bold ғафсии матн ва text-2xl андозаи онро муайян мекунад."
//     },
//     {
//       "question": "Кадом class кунҷҳои гирдшуда месозад?",
//       "options": [
//         "rounded-xl",
//         "corner-xl",
//         "radius-xl",
//         "round-xl"
//       ],
//       "answer": 0,
//       "explanation": "rounded-xl кунҷҳои элементро гирд мекунад."
//     },
//     {
//       "question": "Кадом class элементро дар марказ ҷойгир мекунад?",
//       "options": [
//         "center-all",
//         "items-center justify-center",
//         "middle",
//         "place-middle"
//       ],
//       "answer": 1,
//       "explanation": "items-center ва justify-center элементро дар марказ ҷойгир мекунанд."
//     },
//     {
//       "question": "Кадом class барои responsive design истифода мешавад?",
//       "options": [
//         "md:",
//         "responsive:",
//         "screen:",
//         "device:"
//       ],
//       "answer": 0,
//       "explanation": "Prefix-и md: class-ро аз андозаи миёнаи экран фаъол мекунад."
//     }
//   ],
//   "JavaScript": [
//     {
//       "question": "JavaScript чист?",
//       "options": [
//         "Забони барномасозии серверӣ",
//         "Забони барномасозии клиентӣ ва серверӣ",
//         "Фақат CSS framework",
//         "Базаи маълумот"
//       ],
//       "answer": 1,
//       "explanation": "JavaScript забони барномасозии бисёрҳадафа аст, ки ҳам дар браузер (клиент) ва ҳам дар сервер (Node.js) истифода мешавад."
//     },
//     {
//       "question": "Кадом калима барои эълон кардани тағйирёбандаи доимӣ истифода мешавад?",
//       "options": [
//         "var",
//         "let",
//         "const",
//         "static"
//       ],
//       "answer": 2,
//       "explanation": "const барои эълон кардани тағйирёбандае истифода мешавад, ки қиматашро дигар кардан мумкин нест."
//     },
//     {
//       "question": "Натиҷаи typeof null чист?",
//       "options": [
//         "null",
//         "object",
//         "undefined",
//         "number"
//       ],
//       "answer": 1,
//       "explanation": "Дар JavaScript typeof null ба 'object' баробар аст (ин хатои таърихии забонист)."
//     },
//     {
//       "question": "Кадом оператор барои муқоисаи қатъӣ (strict equality) истифода мешавад?",
//       "options": [
//         "==",
//         "===",
//         "=",
//         "!="
//       ],
//       "answer": 1,
//       "explanation": "=== намуд ва қиматро муқоиса мекунад, ҳол он ки == танҳо қиматро муқоиса мекунад."
//     },
//     {
//       "question": "Функсияи стрелка (arrow function) чӣ тавр навишта мешавад?",
//       "options": [
//         "function() {}",
//         "() => {}",
//         "func => {}",
//         "=> function() {}"
//       ],
//       "answer": 1,
//       "explanation": "Arrow function бо синтаксиси () => {} навишта мешавад ва this-и худро надорад."
//     },
//     {
//       "question": "Кадом усул барои илова кардани элемент ба охири массив истифода мешавад?",
//       "options": [
//         "push()",
//         "pop()",
//         "shift()",
//         "unshift()"
//       ],
//       "answer": 0,
//       "explanation": "push() элементро ба охири массив илова мекунад."
//     },
//     {
//       "question": "Кадом усул элементро аз охири массив хориҷ мекунад?",
//       "options": [
//         "push()",
//         "pop()",
//         "shift()",
//         "slice()"
//       ],
//       "answer": 1,
//       "explanation": "pop() охирин элементи массивро хориҷ ва бармегардонад."
//     },
//     {
//       "question": "Объекти JSON чӣ кор мекунад?",
//       "options": [
//         "Маълумотро ба форматҳои дуӣ табдил медиҳад",
//         "Маълумотро байни JavaScript ва сатр мубодила мекунад",
//         "Танҳо барои массивҳо истифода мешавад",
//         "Барои эҷоди DOM истифода мешавад"
//       ],
//       "answer": 1,
//       "explanation": "JSON (JavaScript Object Notation) барои табдил додани объектҳо ба сатр (stringify) ва баръакс (parse) истифода мешавад."
//     },
//     {
//       "question": "Кадом калима барои эълон кардани функсия истифода мешавад?",
//       "options": [
//         "func",
//         "function",
//         "def",
//         "method"
//       ],
//       "answer": 1,
//       "explanation": "Дар JavaScript функсияҳо бо калимаи function эълон карда мешаванд."
//     },
//     {
//       "question": "Натиҷаи 2 + '2' чист?",
//       "options": [
//         "4",
//         "22",
//         "NaN",
//         "Error"
//       ],
//       "answer": 1,
//       "explanation": "Агар яке аз операндҳо сатр бошад, + амалӣ конкатенатсия (васлкунӣ) мекунад."
//     },
//     {
//       "question": "Кадом усул барои табдил додани массив ба сатр истифода мешавад?",
//       "options": [
//         "join()",
//         "split()",
//         "concat()",
//         "slice()"
//       ],
//       "answer": 0,
//       "explanation": "join() элементҳои массивро бо ҷудокунандаи додашуда ба сатр муттаҳид мекунад."
//     },
//     {
//       "question": "Promise дар JavaScript барои чӣ истифода мешавад?",
//       "options": [
//         "Барои эҷоди ҳалқаҳо",
//         "Барои идоракунии амалҳои асинхронӣ",
//         "Барои эълон кардани тағйирёбандаҳо",
//         "Барои кор бо DOM"
//       ],
//       "answer": 1,
//       "explanation": "Promise натиҷаи амалҳои асинхронӣ (муваффақ ё ноком)-ро ифода мекунад."
//     },
//     {
//       "question": "Кадом калима барои интизории Promise истифода мешавад?",
//       "options": [
//         "wait",
//         "await",
//         "then",
//         "async"
//       ],
//       "answer": 1,
//       "explanation": "await дар дохили функсияи async барои интизории ҳалли Promise истифода мешавад."
//     },
//     {
//       "question": "Кадом усул барои ҷустуҷӯи элемент бо ID истифода мешавад?",
//       "options": [
//         "document.querySelector()",
//         "document.getElementById()",
//         "document.getElementsByClassName()",
//         "document.getElementsByTagName()"
//       ],
//       "answer": 1,
//       "explanation": "document.getElementById() элементро бо ID-и додашуда бармегардонад."
//     },
//     {
//       "question": "Кадом ҳодиса (event) ҳангоми клик кардан ба элемент ба вуқӯъ меояд?",
//       "options": [
//         "mouseover",
//         "click",
//         "keydown",
//         "load"
//       ],
//       "answer": 1,
//       "explanation": "Ҳодисаи click ҳангоми пахш кардани тугмаи муш ба элемент ба вуқӯъ меояд."
//     },
//     {
//       "question": "Кадом усул барои илова кардани ҳодиса ба элемент истифода мешавад?",
//       "options": [
//         "addEvent()",
//         "addEventListener()",
//         "onEvent()",
//         "attachEvent()"
//       ],
//       "answer": 1,
//       "explanation": "addEventListener() усули стандартии илова кардани ҳодисаҳо ба элементҳост."
//     },
//     {
//       "question": "Натиҷаи Boolean(0) чист?",
//       "options": [
//         "true",
//         "false",
//         "0",
//         "undefined"
//       ],
//       "answer": 1,
//       "explanation": "0 яке аз қиматҳои falsy аст, бинобар ин Boolean(0) ба false баробар аст."
//     },
//     {
//       "question": "Кадом усул барои эҷоди нусхаи сатҳии (shallow copy) объект истифода мешавад?",
//       "options": [
//         "Object.assign()",
//         "Object.copy()",
//         "Object.clone()",
//         "Object.duplicate()"
//       ],
//       "answer": 0,
//       "explanation": "Object.assign() ё оператори spread (... ) барои эҷоди нусхаи сатҳӣ истифода мешавад."
//     },
//     {
//       "question": "Кадом калима барои хориҷ шудан аз ҳалқа истифода мешавад?",
//       "options": [
//         "exit",
//         "break",
//         "stop",
//         "return"
//       ],
//       "answer": 1,
//       "explanation": "break ҳалқаро пурра қатъ мекунад."
//     },
//     {
//       "question": "Кадом калима барои гузаштан ба итератсияи навбатӣ истифода мешавад?",
//       "options": [
//         "skip",
//         "continue",
//         "next",
//         "pass"
//       ],
//       "answer": 1,
//       "explanation": "continue итератсияи ҷориро қатъ карда, ба итератсияи навбатӣ мегузарад."
//     },
//     {
//       "question": "Кадом усул барои табдил додани сатр ба массив истифода мешавад?",
//       "options": [
//         "join()",
//         "split()",
//         "slice()",
//         "substring()"
//       ],
//       "answer": 1,
//       "explanation": "split() сатрро бо ҷудокунандаи додашуда ба массив тақсим мекунад."
//     },
//     {
//       "question": "Кадом намуди маълумот дар JavaScript вуҷуд надорад?",
//       "options": [
//         "string",
//         "number",
//         "boolean",
//         "character"
//       ],
//       "answer": 3,
//       "explanation": "Дар JavaScript намуди ҷудогонаи character вуҷуд надорад; ҳарфҳо низ string ҳисобида мешаванд."
//     },
//     {
//       "question": "Кадом усул барои санҷидани мавҷудияти хосият дар объект истифода мешавад?",
//       "options": [
//         "hasOwnProperty()",
//         "hasProperty()",
//         "contains()",
//         "exists()"
//       ],
//       "answer": 0,
//       "explanation": "hasOwnProperty() месанҷад, ки оё объект хосияти додашударо дорад ё не."
//     },
//     {
//       "question": "Кадом калима барои эълон кардани функсияи асинхронӣ истифода мешавад?",
//       "options": [
//         "async",
//         "await",
//         "promise",
//         "defer"
//       ],
//       "answer": 0,
//       "explanation": "async пеш аз function гузошта мешавад, то функсия Promise баргардонад."
//     },
//     {
//       "question": "Натиҷаи [] == false чист?",
//       "options": [
//         "true",
//         "false",
//         "Error",
//         "undefined"
//       ],
//       "answer": 0,
//       "explanation": "Бо == ҳарду тараф ба 0 табдил дода мешаванд, бинобар ин true мешавад."
//     },
//     {
//       "question": "Кадом усул барои филтр кардани элементҳои массив истифода мешавад?",
//       "options": [
//         "map()",
//         "filter()",
//         "reduce()",
//         "forEach()"
//       ],
//       "answer": 1,
//       "explanation": "filter() массиви нави аз элементҳои шартро қонеъкунанда эҷод мекунад."
//     },
//     {
//       "question": "Кадом усул барои табдил додани ҳар як элементи массив истифода мешавад?",
//       "options": [
//         "map()",
//         "filter()",
//         "find()",
//         "some()"
//       ],
//       "answer": 0,
//       "explanation": "map() ба ҳар як элемент функсия татбиқ карда, массиви нав бармегардонад."
//     },
//     {
//       "question": "Кадом усул барои ҷамъ кардани ҳамаи элементҳои массив истифода мешавад?",
//       "options": [
//         "map()",
//         "filter()",
//         "reduce()",
//         "forEach()"
//       ],
//       "answer": 2,
//       "explanation": "reduce() массивро ба як қимат (масалан ҷамъ) кам мекунад."
//     },
//     {
//       "question": "Кадом калима барои эълон кардани синф (class) истифода мешавад?",
//       "options": [
//         "class",
//         "object",
//         "struct",
//         "type"
//       ],
//       "answer": 0,
//       "explanation": "Дар ES6 калимаи class барои эълон кардани синфҳо ҷорӣ шуд."
//     },
//     {
//       "question": "Кадом усул барои санҷидани он ки оё ҳама элементҳо шартро қонеъ мекунанд истифода мешавад?",
//       "options": [
//         "some()",
//         "every()",
//         "find()",
//         "includes()"
//       ],
//       "answer": 1,
//       "explanation": "every() true бармегардонад, агар ҳама элементҳо шартро қонеъ кунанд."
//     },
//     {
//       "question": "Кадом калима барои сохтани тағйирёбанда истифода мешавад?",
//       "options": [
//         "style",
//         "class",
//         "let",
//         "html"
//       ],
//       "answer": 2,
//       "explanation": "let барои эълон кардани тағйирёбанда истифода мешавад."
//     },
//     {
//       "question": "Кадом калима барои тағйирёбандаи тағйирнопазир истифода мешавад?",
//       "options": [
//         "var",
//         "let",
//         "const",
//         "static"
//       ],
//       "answer": 2,
//       "explanation": "const барои эълон кардани тағйирёбандаи аз нав таъйиннашаванда истифода мешавад."
//     },
//     {
//       "question": "Кадом оператор барои муқоисаи қатъӣ истифода мешавад?",
//       "options": [
//         "=",
//         "==",
//         "===",
//         "!="
//       ],
//       "answer": 2,
//       "explanation": "Оператори === ҳам қимат ва ҳам типро муқоиса мекунад."
//     },
//     {
//       "question": "Кадом метод элементро аз рӯйхат интихоб мекунад?",
//       "options": [
//         "document.querySelector()",
//         "document.getStyle()",
//         "html.select()",
//         "page.find()"
//       ],
//       "answer": 0,
//       "explanation": "querySelector аввалин элементро мувофиқи CSS selector интихоб мекунад."
//     },
//     {
//       "question": "Кадом метод ба массив элемент илова мекунад?",
//       "options": [
//         "add()",
//         "push()",
//         "insert()",
//         "appendArray()"
//       ],
//       "answer": 1,
//       "explanation": "Методи push элементро ба охири массив илова мекунад."
//     },
//     {
//       "question": "Кадом тип барои матн истифода мешавад?",
//       "options": [
//         "Number",
//         "Boolean",
//         "String",
//         "Array"
//       ],
//       "answer": 2,
//       "explanation": "String барои нигоҳ доштани матн истифода мешавад."
//     },
//     {
//       "question": "Қимати true ба кадом тип тааллуқ дорад?",
//       "options": [
//         "String",
//         "Boolean",
//         "Number",
//         "Object"
//       ],
//       "answer": 1,
//       "explanation": "true ва false қиматҳои Boolean мебошанд."
//     },
//     {
//       "question": "Кадом калима функсияро эълон мекунад?",
//       "options": [
//         "function",
//         "method",
//         "def",
//         "func"
//       ],
//       "answer": 0,
//       "explanation": "Калимаи function барои сохтани функсия истифода мешавад."
//     },
//     {
//       "question": "JavaScript барои чӣ истифода мешавад?",
//       "options": [
//         "Барои интерактивии вебсайт",
//         "Барои танҳо дизайн",
//         "Барои сохтани тасвир",
//         "Барои насби система"
//       ],
//       "answer": 0,
//       "explanation": "JavaScript мантиқ ва интерактивии вебсайтро таъмин мекунад."
//     },
//     {
//       "question": "Кадом оператор барои ҷамъ кардани ду адад истифода мешавад?",
//       "options": [
//         "+",
//         "-",
//         "*",
//         "/"
//       ],
//       "answer": 0,
//       "explanation": "Оператори + барои ҷамъ истифода мешавад."
//     }
//   ],
//   "React": [
//     {
//       "question": "React чист?",
//       "options": [
//         "Китобхонаи (library) JavaScript барои сохтани интерфейси корбарӣ",
//         "Забони барномасозӣ",
//         "Базаи маълумот",
//         "Фреймворки серверӣ"
//       ],
//       "answer": 0,
//       "explanation": "React китобхонаи JavaScript мебошад, ки аз ҷониби Meta барои сохтани UI таҳия шудааст."
//     },
//     {
//       "question": "JSX дар React чист?",
//       "options": [
//         "Тавсеаи синтаксиси JavaScript, ки ба HTML шабоҳат дорад",
//         "Навъи нави базаи маълумот",
//         "Файли сабкҳои CSS",
//         "Плагини браузер"
//       ],
//       "answer": 0,
//       "explanation": "JSX (JavaScript XML) имкон медиҳад, ки сохтори HTML-ро дар дохили коди JavaScript нависем."
//     },
//     {
//       "question": "Компонент дар React чист?",
//       "options": [
//         "Қисми ҷудогона ва дубора истифодашавандаи интерфейс",
//         "Функсияи махсус барои базаи маълумот",
//         "Файли танзимоти сервер",
//         "Теги стандартии HTML"
//       ],
//       "answer": 0,
//       "explanation": "Компонентҳо блогҳои асосии сохтории React мебошанд, ки интерфейсро ба қисмҳои хурд ҷудо мекунанд."
//     },
//     {
//       "question": "Virtual DOM дар React чӣ кор мекунад?",
//       "options": [
//         "Нусхаи сабуки DOM-и ҳақиқиро нигоҳ дошта, тағйиротҳоро зудтар андеша ва оптимизатсия мекунад",
//         "Пайвасти интернетгаро тез мекунад",
//         "Маълумотро дар сервер нигоҳ медорад",
//         "Файлҳои CSS-ро фишурда месозад"
//       ],
//       "answer": 0,
//       "explanation": "Virtual DOM ба React имкон медиҳад, ки танҳо қисмҳои тағйирёфтаи саҳифаро дар DOM-и ҳақиқӣ алоҳида нав кунад."
//     },
//     {
//       "question": "Props дар React барои чӣ истифода мешаванд?",
//       "options": [
//         "Барои интиқол додани маълумот аз компоненти падари ба компоненти фарзанд",
//         "Барои нигоҳ доштани ҳолати дохилии компонент",
//         "Барои пайваст кардани базаи маълумот",
//         "Барои эҷоди пайвандҳои асинхронӣ"
//       ],
//       "answer": 0,
//       "explanation": "Props (properties) барои гузаронидани маълумот байни компонентҳо истифода мешаванд ва танҳо барои хондан (read-only) мебошанд."
//     },
//     {
//       "question": "State дар React чист?",
//       "options": [
//         "Объекти дохилӣ, ки ҳолат ва маълумотҳои тағйирёбандаи компонентиро нигоҳ медорад",
//         "Параметри беруна, ки аз дигар компонент меояд",
//         "Функсияи пайвастшавӣ ба сервер",
//         "Номи китобхонаи беруна"
//       ],
//       "answer": 0,
//       "explanation": "State ҳолати дохилии компонентро идора мекунад ва ҳангоми тағйирёбии он компонент аз нав рендер мешавад."
//     },
//     {
//       "question": "Кадом Hook барои идоракунии state дар компонентҳои функсионалӣ истифода мешавад?",
//       "options": [
//         "useState",
//         "useEffect",
//         "useContext",
//         "useReducer"
//       ],
//       "answer": 0,
//       "explanation": "useState Hook ба мо имкон медиҳад, ки ба компонентҳои функсионалӣ state илова кунем."
//     },
//     {
//       "question": "Кадом Hook барои иҷрои эффектҳои канорӣ (side effects) истифода мешавад?",
//       "options": [
//         "useEffect",
//         "useState",
//         "useRef",
//         "useMemo"
//       ],
//       "answer": 0,
//       "explanation": "useEffect барои кор бо API, зангҳои асинхронӣ ва дигар эффектҳои канорӣ истифода мешавад."
//     },
//     {
//       "question": "Синтаксиси дурусти useState кадом аст?",
//       "options": [
//         "const [count, setCount] = useState(0);",
//         "const count = useState(0);",
//         "let count = React.state(0);",
//         "const [count] = React.useCount(0);"
//       ],
//       "answer": 0,
//       "explanation": "useState массиверо бо ду элемент бармегардонад: қимати ҷорӣ ва функсия барои тағйир додани он."
//     },
//     {
//       "question": "Оё Props-ро дар дохили компоненти фарзанд тағйир додан мумкин аст?",
//       "options": [
//         "Нут, Props танҳо барои хондан (read-only) мебошад",
//         "Бале, бевосита тағйир додан мумкин аст",
//         "Танҳо бо истифода аз var",
//         "Танҳо дар компонентҳои классова"
//       ],
//       "answer": 0,
//       "explanation": "Props immutable (тағйирнапазир) мебошанд ва компонент набояд props-и худро тағйир диҳад."
//     },
//     {
//       "question": "Дар React атрибути 'key' ҳангоми харитасозии (map) массивҳо барои чӣ лозим аст?",
//       "options": [
//         "Барои муайян кардани идентификатори беназири ҳар як элемент дар рӯйхат ва беҳтар кардани коркарди рендер",
//         "Барои пайваст кардани CSS",
//         "Барои табдил додани элемент ба сатр",
//         "Барои эҷоди алоқаи гиперпайванд"
//       ],
//       "answer": 0,
//       "explanation": "Калиди 'key' ба React кумак мекунад, ки кадом элементҳо тағйир ёфтаанд, илова ё хориҷ шудаанд."
//     },
//     {
//       "question": "Кадом фармон барои эҷоди лоиҳаи нави React бо Create React App истифода мешавад?",
//       "options": [
//         "npx create-react-app my-app",
//         "npm install react",
//         "npm start react-app",
//         "react new my-app"
//       ],
//       "answer": 0,
//       "explanation": "Фармони 'npx create-react-app my-app' шаблон ва сохтори пурраи лоиҳаи React-ро месозад."
//     },
//     {
//       "question": "Fragment (<React.Fragment> ё <>...</>) дар React барои чӣ истифода мешавад?",
//       "options": [
//         "Барои гурӯҳбандии якчанд элементҳо бе илова кардани ноди изофӣ ба DOM",
//         "Барои пайваст кардани базаи маълумот",
//         "Барои ороиши сабкҳои CSS",
//         "Барои фишурда кардани рамзи JavaScript"
//       ],
//       "answer": 0,
//       "explanation": "Fragments имкон медиҳанд, ки якчанд элементро бе илова кардани <div>-и иловагӣ гурӯҳбандӣ кунед."
//     },
//     {
//       "question": "Кадом Hook барои дастрасӣ ба ссилкаи бевоситаи элементи DOM истифода мешавад?",
//       "options": [
//         "useRef",
//         "useMemo",
//         "useCallback",
//         "useContext"
//       ],
//       "answer": 0,
//       "explanation": "useRef объектеро бармегардонад, ки хосияти .current-и он ба элементи DOM пайваст мешавад."
//     },
//     {
//       "question": "Массиви вобастагӣ (dependency array) дар useEffect барои чӣ хизмат мекунад?",
//       "options": [
//         "Муайян мекунад, ки Effect кай ва ҳангоми тағйири кадом тағйирёбандаҳо бояд дубора иҷро шавад",
//         "Рӯйхати ҳамаи props-ро нигоҳ медорад",
//         "Барои пайваст кардани файлҳои CSS",
//         "Элементҳои DOM-ро нест мекунад"
//       ],
//       "answer": 0,
//       "explanation": "Агар массиви вобастагӣ холӣ [] бошад, useEffect танҳо як бор ҳангоми монтиронии (mount) компонент иҷро мешавад."
//     },
//     {
//       "question": "React Context API барои чӣ истифода мешавад?",
//       "options": [
//         "Барои гузаронидани маълумот ба дарахти компонентҳо бе зарурати интиқоли дастии props (Prop Drilling)",
//         "Барои пайваст шудан ба базаи маълумоти SQL",
//         "Барои эҷоди аниматсияҳо",
//         "Барои фишурда кардани тасвирҳо"
//       ],
//       "answer": 0,
//       "explanation": "Context имкон медиҳад, ки маълумотҳои глобалӣ (масалан, тема ё маълумоти корбар) ба ҳамаи компонентҳо дастрас бошанд."
//     },
//     {
//       "question": "Кадом Hook барои истифода аз Context истифода мешавад?",
//       "options": [
//         "useContext",
//         "useReducer",
//         "useStore",
//         "useState"
//       ],
//       "answer": 0,
//       "explanation": "useContext ба мо имкон медиҳад, ки қимати ҷории контекстро бихонем."
//     },
//     {
//       "question": "Кадом метод дар компонентҳои классова барои рендер кардани HTML истифода мешавад?",
//       "options": [
//         "render()",
//         "display()",
//         "return()",
//         "show()"
//       ],
//       "answer": 0,
//       "explanation": "Дар компонентҳои классова методи render() метавонад JSX-ро баргардонад."
//     },
//     {
//       "question": "Controlled Component дар React чист?",
//       "options": [
//         "Компоненте, ки қимати формаи он (input) тавассути State-и React идора карда мешавад",
//         "Компоненте, ки танҳо сабкҳои CSS дорад",
//         "Компоненте, ки дар сервер кор мекунад",
//         "Компоненте, ки хосияти props надорад"
//       ],
//       "answer": 0,
//       "explanation": "Дар controlled components, манбаи аслии ҳақиқат (source of truth) React state мебошад."
//     },
//     {
//       "question": "StrictMode дар React барои чӣ истифода мешавад?",
//       "options": [
//         "Барои дарёфти хатогиҳо ва огоҳиҳо дар давраи таҳия (development)",
//         "Барои суръат бахшидан ба лоиҳа дар продакшн",
//         "Барои бастани дастрасӣ ба саҳифа",
//         "Барои рамзгузории код"
//       ],
//       "answer": 0,
//       "explanation": "React.StrictMode воситаест барои ошкор кардани мушкилоти эҳтимолӣ дар рамзи барнома."
//     },
//     {
//       "question": "Кадом Hook барои кэшкунии (кэш кардани) натиҷаи ҳисобкуниҳои вазнин истифода мешавад?",
//       "options": [
//         "useMemo",
//         "useCallback",
//         "useRef",
//         "useDeferredValue"
//       ],
//       "answer": 0,
//       "explanation": "useMemo натиҷаи ҳисобкуниро кэш мекунад, то он дар ҳар рендер аз нав ҳисоб карда нашавад."
//     },
//     {
//       "question": "Кадом Hook барои кэш кардани худи функсия (муайянкунии функсия) истифода мешавад?",
//       "options": [
//         "useCallback",
//         "useMemo",
//         "useEffect",
//         "useImperativeHandle"
//       ],
//       "answer": 0,
//       "explanation": "useCallback экземпляри функсияро дар байни рендерҳо кэш мекунад."
//     },
//     {
//       "question": "Higher-Order Component (HOC) дар React чист?",
//       "options": [
//         "Функсияе, ки компонентро мегирад ва компоненти навро бармегардонад",
//         "Hook-и махсус барои идоракунии роутҳо",
//         "Элементи стандартии HTML",
//         "Базаи маълумот барои React"
//       ],
//       "answer": 0,
//       "explanation": "HOC паттернест барои дубора истифода бурдани мантиқи компонентҳо."
//     },
//     {
//       "question": "Барои пайваст кардани роутинг (навигатсия байни саҳифаҳо) дар React кадом китобхона машҳур аст?",
//       "options": [
//         "react-router-dom",
//         "react-navigation",
//         "react-path",
//         "express"
//       ],
//       "answer": 0,
//       "explanation": "react-router-dom китобхонаи стандартии навигатсия барои React мебошад."
//     },
//     {
//       "question": "Кадом Hook барои идоракунии мантиқи мураккаби state (монанд ба Redux) истифода мешавад?",
//       "options": [
//         "useReducer",
//         "useState",
//         "useContext",
//         "useDeferredValue"
//       ],
//       "answer": 0,
//       "explanation": "useReducer алтернатива ба useState аст, ки барои идоракунии State-ҳои мураккаб мувофиқ аст."
//     },
//     {
//       "question": "Lifting State Up дар React чист?",
//       "options": [
//         "Гузаронидани state ба наздиктарин компоненти умумии падари (parent) барои мубодилаи маълумот",
//         "Ба кӯчонидани маълумот ба сервер",
//         "Ба нест кардани state аз компонент",
//         "Ба табдил додани state ба props-и глобалӣ"
//       ],
//       "answer": 0,
//       "explanation": "Ҳангоми зарурати мубодилаи state байни якчанд компонентҳо, он ба компоненти падарии онҳо гузаронида мешавад."
//     },
//     {
//       "question": "Чӣ тавр ҳодисаи кликро (click) дар React пайваст мекунанд?",
//       "options": [
//         "onClick={handleClick}",
//         "onclick=\"handleClick()\"",
//         "on-click={handleClick}",
//         "click={handleClick}"
//       ],
//       "answer": 0,
//       "explanation": "Дар React номҳои ҳодисаҳо бо тарзи camelCase навишта мешаванд, масалан: onClick."
//     },
//     {
//       "question": "React.memo барои чӣ истифода мешавад?",
//       "options": [
//         "Барои пешгирӣ аз рендери беҷои компоненти фарзанд, агар props-и он тағйир наёфта бошад",
//         "Барои нигоҳ доштани маълумот дар LocalStorage",
//         "Барои кэш кардани дархостҳои HTTP",
//         "Барои сохтани роутҳои динамикӣ"
//       ],
//       "answer": 0,
//       "explanation": "React.memo компоненти мемоизатсияшуда месозад, ки танҳо ҳангоми тағйири props рендер мешавад."
//     },
//     {
//       "question": "Компоненти Uncontrolled дар React чист?",
//       "options": [
//         "Компоненте, ки маълумоти он бевосита тавассути DOM (масалан бо useRef) идора мешавад",
//         "Компоненте, ки хатогӣ дорад",
//         "Компоненте, ки useState-ро истифода мебарад",
//         "Компоненте, ки ҳеҷ гоҳ рендер намешавад"
//       ],
//       "answer": 0,
//       "explanation": "Дар uncontrolled components, маълумоти элементҳоро худи DOM нигоҳ медорад."
//     },
//     {
//       "question": "Кадом хусусият дар React 18 барои боркунии тадриҷии компонентҳо (code splitting) бо Suspense истифода мешавад?",
//       "options": [
//         "React.lazy()",
//         "React.async()",
//         "React.defer()",
//         "React.import()"
//       ],
//       "answer": 0,
//       "explanation": "React.lazy() имкон медиҳад, ки компонентҳо ба таври динамикӣ (ҳангоми зарурат) бор карда шаванд."
//     },
//     {
//       "question": "React чист?",
//       "options": [
//         "Забони барномасозӣ",
//         "Китобхонаи JavaScript",
//         "Базаи маълумот",
//         "Системаи оператсионӣ"
//       ],
//       "answer": 1,
//       "explanation": "React китобхонаи JavaScript барои сохтани интерфейсҳо мебошад."
//     },
//     {
//       "question": "Компонент дар React чӣ аст?",
//       "options": [
//         "Қисми такроран истифодашавандаи интерфейс",
//         "Файли CSS",
//         "Базаи маълумот",
//         "Функсияи сервер"
//       ],
//       "answer": 0,
//       "explanation": "Компонент қисми мустақил ва такроран истифодашавандаи интерфейс мебошад."
//     },
//     {
//       "question": "Кадом hook барои state истифода мешавад?",
//       "options": [
//         "useEffect",
//         "useState",
//         "useRouter",
//         "useStyle"
//       ],
//       "answer": 1,
//       "explanation": "useState барои нигоҳдорӣ ва тағйир додани state истифода мешавад."
//     },
//     {
//       "question": "Кадом hook барои иҷрои effect истифода мешавад?",
//       "options": [
//         "useEffect",
//         "useState",
//         "useData",
//         "useAction"
//       ],
//       "answer": 0,
//       "explanation": "useEffect барои side effect-ҳо истифода мешавад."
//     },
//     {
//       "question": "JSX чист?",
//       "options": [
//         "Синтаксиси монанд ба HTML дар JavaScript",
//         "Файли JSON",
//         "Забони базаи маълумот",
//         "CSS framework"
//       ],
//       "answer": 0,
//       "explanation": "JSX имкон медиҳад, ки markup дар дохили JavaScript навишта шавад."
//     },
//     {
//       "question": "Props барои чӣ истифода мешаванд?",
//       "options": [
//         "Барои фиристодани маълумот ба компонент",
//         "Барои сохтани базаи маълумот",
//         "Барои насби React",
//         "Барои тағйири CSS-и браузер"
//       ],
//       "answer": 0,
//       "explanation": "Props маълумотро аз компоненти волидайн ба компоненти фарзанд мефиристанд."
//     },
//     {
//       "question": "State чист?",
//       "options": [
//         "Маълумоти дохилии тағйирёбандаи компонент",
//         "Файли HTML",
//         "Номи сервер",
//         "Системаи CSS"
//       ],
//       "answer": 0,
//       "explanation": "State маълумоти дохилии компонент аст, ки метавонад тағйир ёбад."
//     },
//     {
//       "question": "Барои рӯйхати React кадом prop муҳим аст?",
//       "options": [
//         "id",
//         "key",
//         "name",
//         "list"
//       ],
//       "answer": 1,
//       "explanation": "key ба React барои муайян кардани элементҳои рӯйхат кӯмак мекунад."
//     },
//     {
//       "question": "Кадом command лоиҳаи React бо Vite месозад?",
//       "options": [
//         "npm create vite@latest",
//         "npm install react-page",
//         "react new project",
//         "vite start react"
//       ],
//       "answer": 0,
//       "explanation": "npm create vite@latest барои сохтани лоиҳаи нав бо Vite истифода мешавад."
//     },
//     {
//       "question": "React Router барои чӣ истифода мешавад?",
//       "options": [
//         "Барои идора кардани саҳифаҳо ва роҳҳо",
//         "Барои дизайн",
//         "Барои базаи маълумот",
//         "Барои сохтани тасвир"
//       ],
//       "answer": 0,
//       "explanation": "React Router навигатсия ва route-ҳои барномаи React-ро идора мекунад."
//     }
//   ]
// };

// export default tests;


const tests = {
  "HTML": [
    {
      id: 1,
      question: { tj: "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?", ru: "Какой тег используется для главного заголовка?", en: "Which tag is used for the main heading?" },
      options: { tj: ["<p>", "<h1>", "<div>", "<span>"], ru: ["<p>", "<h1>", "<div>", "<span>"], en: ["<p>", "<h1>", "<div>", "<span>"] },
      answer: 1,
      explanation: { tj: "Теги <h1> барои сарлавҳаи сатҳи якум истифода мешавад.", ru: "Тег <h1> используется для заголовка первого уровня.", en: "The <h1> tag is used for a level-one heading." }
    },
    {
      id: 2,
      question: { tj: "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?", ru: "Какой тег используется для главного заголовка?", en: "Which tag is used for the main heading?" },
      options: { tj: ["<p>", "<h1>", "<div>", "<span>"], ru: ["<p>", "<h1>", "<div>", "<span>"], en: ["<p>", "<h1>", "<div>", "<span>"] },
      answer: 1,
      explanation: { tj: "Теги <h1> барои сарлавҳаи сатҳи якум истифода мешавад.", ru: "Тег <h1> используется для заголовка первого уровня.", en: "The <h1> tag is used for a level-one heading." }
    },
    {
      id: 3,
      question: { tj: "Кадом тег барои параграф истифода мешавад?", ru: "Какой тег используется для абзаца?", en: "Which tag is used for a paragraph?" },
      options: { tj: ["<text>", "<p>", "<paragraph>", "<div>"], ru: ["<text>", "<p>", "<paragraph>", "<div>"], en: ["<text>", "<p>", "<paragraph>", "<div>"] },
      answer: 1,
      explanation: { tj: "Теги <p> барои сохтани параграф истифода мешавад.", ru: "Тег <p> используется для создания абзаца.", en: "The <p> tag is used to create a paragraph." }
    },
    {
      id: 4,
      question: { tj: "Кадом тег барои сохтани пайванд истифода мешавад?", ru: "Какой тег используется для создания ссылки?", en: "Which tag is used to create a link?" },
      options: { tj: ["<link>", "<a>", "<href>", "<url>"], ru: ["<link>", "<a>", "<href>", "<url>"], en: ["<link>", "<a>", "<href>", "<url>"] },
      answer: 1,
      explanation: { tj: "Теги <a> барои сохтани hyperlink истифода мешавад", ru: "Тег <a> используется для создания гиперссылки.", en: "The <a> tag is used to create a hyperlink." }
    },
    {
      id: 5,
      question: { tj: "Кадом атрибут суроғаи пайвандро дар теги <a> муайян мекунад?", ru: "Какой атрибут определяет адрес ссылки в теге <a>?", en: "Which attribute specifies the link address in the <a> tag?" },
      options: { tj: ["src", "link", "href", "url"], ru: ["src", "link", "href", "url"], en: ["src", "link", "href", "url"] },
      answer: 2,
      explanation: { tj: "Атрибути href суроғаи пайвандро муайян мекунад.", ru: "Атрибут href определяет адрес ссылки.", en: "The href attribute specifies the link address." }
    },
    {
      id: 6,
      question: { tj: "Кадом тег барои гузоштани тасвир истифода мешавад?", ru: "Какой тег используется для вставки изображения?", en: "Which tag is used to insert an image?" },
      options: { tj: ["<image>", "<picture>", "<img>", "<src>"], ru: ["<image>", "<picture>", "<img>", "<src>"], en: ["<image>", "<picture>", "<img>", "<src>"] },
      answer: 2,
      explanation: { tj: "Теги <img> барои нишон додани тасвир истифода мешавад.", ru: "Тег <img> используется для отображения изображения.", en: "The <img> tag is used to display an image." }
    },
    {
      id: 7,
      question: { tj: "Кадом атрибут роҳи тасвирро дар теги <img> муайян мекунад?", ru: "Какой атрибут определяет путь к изображению в теге <img>?", en: "Which attribute specifies the image path in the <img> tag?" },
      options: { tj: ["href", "src", "path", "url"], ru: ["href", "src", "path", "url"], en: ["href", "src", "path", "url"] },
      answer: 1,
      explanation: { tj: "Атрибути src роҳи файл ё URL-и тасвирро муайян мекунад.", ru: "Атрибут src определяет путь к файлу или URL изображения.", en: "The src attribute specifies the file path or URL of the image." }
    },
    {
      id: 8,
      question: { tj: "Кадом тег барои рӯйхати номунтазам истифода мешавад?", ru: "Какой тег используется для ненумерованного списка?", en: "Which tag is used for an unordered list?" },
      options: { tj: ["<ol>", "<list>", "<ul>", "<li>"], ru: ["<ol>", "<list>", "<ul>", "<li>"], en: ["<ol>", "<list>", "<ul>", "<li>"] },
      answer: 2,
      explanation: { tj: "Теги <ul> барои сохтани рӯйхати номунтазам истифода мешавад.", ru: "Тег <ul> используется для создания ненумерованного списка.", en: "The <ul> tag is used to create an unordered list." }
    },
    {
      id: 9,
      question: { tj: "Кадом тег як элементи рӯйхатро муайян мекунад?", ru: "Какой тег определяет один элемент списка?", en: "Which tag defines a single list item?" },
      options: { tj: ["<item>", "<li>", "<ul>", "<list>"], ru: ["<item>", "<li>", "<ul>", "<list>"], en: ["<item>", "<li>", "<ul>", "<list>"] },
      answer: 1,
      explanation: { tj: "Теги <li> барои ҳар як элементи рӯйхат истифода мешавад.", ru: "Тег <li> используется для каждого элемента списка.", en: "The <li> tag is used for each item in a list." }
    },
    {
      id: 10,
      question: { tj: "Кадом тег барои рӯйхати рақамдор истифода мешавад?", ru: "Какой тег используется для нумерованного списка?", en: "Which tag is used for a numbered list?" },
      options: { tj: ["<ul>", "<li>", "<ol>", "<list>"], ru: ["<ul>", "<li>", "<ol>", "<list>"], en: ["<ul>", "<li>", "<ol>", "<list>"] },
      answer: 2,
      explanation: { tj: "Теги <ol> рӯйхати тартибдодашуда ё рақамдор месозад.", ru: "Тег <ol> создаёт упорядоченный, или нумерованный, список.", en: "The <ol> tag creates an ordered, or numbered, list." }
    },
    {
      id: 11,
      question: { tj: "Кадом тег барои гузоштани сарлавҳаи сатҳи дуюм истифода мешавад?", ru: "Какой тег используется для заголовка второго уровня?", en: "Which tag is used for a level-two heading?" },
      options: { tj: ["<h1>", "<h2>", "<h3>", "<head>"], ru: ["<h1>", "<h2>", "<h3>", "<head>"], en: ["<h1>", "<h2>", "<h3>", "<head>"] },
      answer: 1,
      explanation: { tj: "Теги <h2> барои сарлавҳаи сатҳи дуюм истифода мешавад.", ru: "Тег <h2> используется для заголовка второго уровня.", en: "The <h2> tag is used for a level-two heading." }
    },
    {
      id: 12,
      question: { tj: "Кадом тег барои гузоштани хати нав истифода мешавад?", ru: "Какой тег используется для переноса строки?", en: "Which tag is used to insert a line break?" },
      options: { tj: ["<break>", "<newline>", "<br>", "<line>"], ru: ["<break>", "<newline>", "<br>", "<line>"], en: ["<break>", "<newline>", "<br>", "<line>"] },
      answer: 2,
      explanation: { tj: "Теги <br> барои гузаштан ба сатри нав истифода мешавад.", ru: "Тег <br> используется для перехода на новую строку.", en: "The <br> tag is used to move to a new line." }
    },
    {
      id: 13,
      question: { tj: "Кадом тег барои сохтани хатти уфуқӣ истифода мешавад?", ru: "Какой тег используется для создания горизонтальной линии?", en: "Which tag is used to create a horizontal line?" },
      options: { tj: ["<line>", "<hr>", "<border>", "<horizontal>"], ru: ["<line>", "<hr>", "<border>", "<horizontal>"], en: ["<line>", "<hr>", "<border>", "<horizontal>"] },
      answer: 1,
      explanation: { tj: "Теги <hr> хатти уфуқиро дар саҳифа нишон медиҳад.", ru: "Тег <hr> отображает горизонтальную линию на странице.", en: "The <hr> tag displays a horizontal line on the page." }
    },
    {
      id: 14,
      question: { tj: "Кадом тег қисми асосии намоишшавандаи HTML-ро дар бар мегирад?", ru: "Какой тег содержит основную отображаемую часть HTML?", en: "Which tag contains the main visible part of the HTML?" },
      options: { tj: ["<head>", "<html>", "<body>", "<main>"], ru: ["<head>", "<html>", "<body>", "<main>"], en: ["<head>", "<html>", "<body>", "<main>"] },
      answer: 2,
      explanation: { tj: "Теги <body> мундариҷаи асосии намоишшавандаи саҳифаро дар бар мегирад.", ru: "Тег <body> содержит основное отображаемое содержимое страницы.", en: "The <body> tag contains the main visible content of the page." }
    },
    {
      id: 15,
      question: { tj: "Кадом тег маълумоти мета ва пайвастҳои CSS-ро дар бар мегирад?", ru: "Какой тег содержит мета-информацию и подключения CSS?", en: "Which tag contains meta information and CSS links?" },
      options: { tj: ["<body>", "<head>", "<meta>", "<info>"], ru: ["<body>", "<head>", "<meta>", "<info>"], en: ["<body>", "<head>", "<meta>", "<info>"] },
      answer: 1,
      explanation: { tj: "Теги <head> маълумоти техникӣ, title, meta ва пайвастҳои stylesheet-ро нигоҳ медорад.", ru: "Тег <head> хранит техническую информацию, title, meta и подключения stylesheet.", en: "The <head> tag holds technical information, the title, meta tags and stylesheet links." }
    },
    {
      id: 16,
      question: { tj: "Кадом тег унвони саҳифаро дар tab-и браузер нишон медиҳад?", ru: "Какой тег отображает заголовок страницы во вкладке браузера?", en: "Which tag displays the page title in the browser tab?" },
      options: { tj: ["<name>", "<title>", "<caption>", "<header>"], ru: ["<name>", "<title>", "<caption>", "<header>"], en: ["<name>", "<title>", "<caption>", "<header>"] },
      answer: 1,
      explanation: { tj: "Теги <title> номи саҳифаро дар tab-и браузер муайян мекунад.", ru: "Тег <title> определяет название страницы во вкладке браузера.", en: "The <title> tag defines the page name in the browser tab." }
    },
    {
      id: 17,
      question: { tj: "Кадом декларация нишон медиҳад, ки ҳуҷҷат HTML5 мебошад?", ru: "Какая декларация указывает, что документ является HTML5?", en: "Which declaration indicates that the document is HTML5?" },
      options: { tj: ["<html5>", "<doctype html>", "<!DOCTYPE html>", "<HTML5>"], ru: ["<html5>", "<doctype html>", "<!DOCTYPE html>", "<HTML5>"], en: ["<html5>", "<doctype html>", "<!DOCTYPE html>", "<HTML5>"] },
      answer: 2,
      explanation: { tj: "Декларацияи <!DOCTYPE html> барои нишон додани HTML5 истифода мешавад.", ru: "Декларация <!DOCTYPE html> используется для указания HTML5.", en: "The <!DOCTYPE html> declaration is used to indicate HTML5." }
    },
    {
      id: 18,
      question: { tj: "Кадом тег барои сохтани ҷадвал истифода мешавад?", ru: "Какой тег используется для создания таблицы?", en: "Which tag is used to create a table?" },
      options: { tj: ["<table>", "<tab>", "<grid>", "<td>"], ru: ["<table>", "<tab>", "<grid>", "<td>"], en: ["<table>", "<tab>", "<grid>", "<td>"] },
      answer: 0,
      explanation: { tj: "Теги <table> барои сохтани ҷадвал истифода мешавад.", ru: "Тег <table> используется для создания таблицы.", en: "The <table> tag is used to create a table." }
    },
    {
      id: 19,
      question: { tj: "Кадом тег як сатри ҷадвалро муайян мекунад?", ru: "Какой тег определяет одну строку таблицы?", en: "Which tag defines a single table row?" },
      options: { tj: ["<td>", "<tr>", "<row>", "<table-row>"], ru: ["<td>", "<tr>", "<row>", "<table-row>"], en: ["<td>", "<tr>", "<row>", "<table-row>"] },
      answer: 1,
      explanation: { tj: "Теги <tr> як сатри ҷадвалро муайян мекунад.", ru: "Тег <tr> определяет одну строку таблицы.", en: "The <tr> tag defines a single table row." }
    },
    {
      id: 20,
      question: { tj: "Кадом тег ячейкаи одии ҷадвалро муайян мекунад?", ru: "Какой тег определяет обычную ячейку таблицы?", en: "Which tag defines a regular table cell?" },
      options: { tj: ["<cell>", "<th>", "<td>", "<data>"], ru: ["<cell>", "<th>", "<td>", "<data>"], en: ["<cell>", "<th>", "<td>", "<data>"] },
      answer: 2,
      explanation: { tj: "Теги <td> барои ячейкаи одии ҷадвал истифода мешавад.", ru: "Тег <td> используется для обычной ячейки таблицы.", en: "The <td> tag is used for a regular table cell." }
    },
    {
      id: 21,
      question: { tj: "Кадом тег барои сарлавҳаи сутуни ҷадвал истифода мешавад?", ru: "Какой тег используется для заголовка столбца таблицы?", en: "Which tag is used for a table column header?" },
      options: { tj: ["<thead>", "<th>", "<header>", "<td>"], ru: ["<thead>", "<th>", "<header>", "<td>"], en: ["<thead>", "<th>", "<header>", "<td>"] },
      answer: 1,
      explanation: { tj: "Теги <th> барои ячейкаи сарлавҳаи ҷадвал истифода мешавад.", ru: "Тег <th> используется для ячейки заголовка таблицы.", en: "The <th> tag is used for a table header cell." }
    },
    {
      id: 22,
      question: { tj: "Кадом тег барои сохтани форма истифода мешавад?", ru: "Какой тег используется для создания формы?", en: "Which tag is used to create a form?" },
      options: { tj: ["<input>", "<form>", "<fieldset>", "<data>"], ru: ["<input>", "<form>", "<fieldset>", "<data>"], en: ["<input>", "<form>", "<fieldset>", "<data>"] },
      answer: 1,
      explanation: { tj: "Теги <form> барои сохтани формаи HTML истифода мешавад.", ru: "Тег <form> используется для создания HTML-формы.", en: "The <form> tag is used to create an HTML form." }
    },
    {
      id: 23,
      question: { tj: "Кадом тег барои майдони воридкунии маълумот истифода мешавад?", ru: "Какой тег используется для поля ввода данных?", en: "Which tag is used for a data input field?" },
      options: { tj: ["<input>", "<text>", "<field>", "<enter>"], ru: ["<input>", "<text>", "<field>", "<enter>"], en: ["<input>", "<text>", "<field>", "<enter>"] },
      answer: 0,
      explanation: { tj: "Теги <input> барои гирифтани маълумот аз корбар истифода мешавад.", ru: "Тег <input> используется для получения данных от пользователя.", en: "The <input> tag is used to receive data from the user." }
    },
    {
      id: 24,
      question: { tj: "Кадом type барои ворид кардани парол истифода мешавад?", ru: "Какой type используется для ввода пароля?", en: "Which type is used for entering a password?" },
      options: { tj: ["type=\"text\"", "type=\"password\"", "type=\"secret\"", "type=\"hidden-password\""], ru: ["type=\"text\"", "type=\"password\"", "type=\"secret\"", "type=\"hidden-password\""], en: ["type=\"text\"", "type=\"password\"", "type=\"secret\"", "type=\"hidden-password\""] },
      answer: 1,
      explanation: { tj: "type=\"password\" матни воридшавандаро ҳамчун парол нишон медиҳад.", ru: "type=\"password\" отображает вводимый текст как пароль.", en: "type=\"password\" displays the entered text as a password." }
    },
    {
      id: 25,
      question: { tj: "Кадом тег барои тугма истифода мешавад?", ru: "Какой тег используется для кнопки?", en: "Which tag is used for a button?" },
      options: { tj: ["<click>", "<button>", "<btn>", "<input-button>"], ru: ["<click>", "<button>", "<btn>", "<input-button>"], en: ["<click>", "<button>", "<btn>", "<input-button>"] },
      answer: 1,
      explanation: { tj: "Теги <button> барои сохтани тугма истифода мешавад.", ru: "Тег <button> используется для создания кнопки.", en: "The <button> tag is used to create a button." }
    },
    {
      id: 26,
      question: { tj: "Кадом тег барои интихоби як ё якчанд вариант истифода мешавад?", ru: "Какой тег используется для выбора одного или нескольких вариантов?", en: "Which tag is used to choose one or more options?" },
      options: { tj: ["<select>", "<option>", "<choice>", "<dropdown>"], ru: ["<select>", "<option>", "<choice>", "<dropdown>"], en: ["<select>", "<option>", "<choice>", "<dropdown>"] },
      answer: 0,
      explanation: { tj: "Теги <select> барои сохтани рӯйхати интихобӣ истифода мешавад.", ru: "Тег <select> используется для создания выпадающего списка выбора.", en: "The <select> tag is used to create a selection list." }
    },
    {
      id: 27,
      question: { tj: "Кадом тег варианти дохили <select>-ро муайян мекунад?", ru: "Какой тег определяет вариант внутри <select>?", en: "Which tag defines an option inside <select>?" },
      options: { tj: ["<choice>", "<option>", "<item>", "<select-item>"], ru: ["<choice>", "<option>", "<item>", "<select-item>"], en: ["<choice>", "<option>", "<item>", "<select-item>"] },
      answer: 1,
      explanation: { tj: "Теги <option> як варианти интихобшавандаро дар <select> муайян мекунад.", ru: "Тег <option> определяет один выбираемый вариант в <select>.", en: "The <option> tag defines a single selectable option in <select>." }
    },
    {
      id: 28,
      question: { tj: "Кадом тег барои қисми асосии мустақили мундариҷа истифода мешавад?", ru: "Какой тег используется для основной самостоятельной части содержимого?", en: "Which tag is used for the main, standalone part of the content?" },
      options: { tj: ["<section>", "<main>", "<content>", "<article-main>"], ru: ["<section>", "<main>", "<content>", "<article-main>"], en: ["<section>", "<main>", "<content>", "<article-main>"] },
      answer: 1,
      explanation: { tj: "Теги <main> мундариҷаи асосии ҳуҷҷатро муайян мекунад.", ru: "Тег <main> определяет основное содержимое документа.", en: "The <main> tag defines the main content of the document." }
    },
    {
      id: 29,
      question: { tj: "Кадом тег барои мундариҷаи мустақил, мисли мақола ё пост, истифода мешавад?", ru: "Какой тег используется для самостоятельного содержимого, например статьи или поста?", en: "Which tag is used for standalone content, such as an article or a post?" },
      options: { tj: ["<article>", "<post>", "<content>", "<section-post>"], ru: ["<article>", "<post>", "<content>", "<section-post>"], en: ["<article>", "<post>", "<content>", "<section-post>"] },
      answer: 0,
      explanation: { tj: "Теги <article> барои мундариҷаи мустақил, масалан мақола ё пост, истифода мешавад.", ru: "Тег <article> используется для самостоятельного содержимого, например статьи или поста.", en: "The <article> tag is used for standalone content, such as an article or a post." }
    },
    {
      id: 30,
      question: { tj: "Кадом тег барои қисми мавзӯии ҳуҷҷат истифода мешавад?", ru: "Какой тег используется для тематической части документа?", en: "Which tag is used for a thematic section of a document?" },
      options: { tj: ["<part>", "<section>", "<area>", "<group>"], ru: ["<part>", "<section>", "<area>", "<group>"], en: ["<part>", "<section>", "<area>", "<group>"] },
      answer: 1,
      explanation: { tj: "Теги <section> барои гурӯҳбандии мундариҷаи марбут ба як мавзӯъ истифода мешавад.", ru: "Тег <section> используется для группировки содержимого, связанного с одной темой.", en: "The <section> tag is used to group content related to a single topic." }
    },
    {
      id: 31,
      question: { tj: "Кадом тег барои қисми поёнии саҳифа истифода мешавад?", ru: "Какой тег используется для нижней части страницы?", en: "Which tag is used for the bottom part of a page?" },
      options: { tj: ["<bottom>", "<footer>", "<end>", "<down>"], ru: ["<bottom>", "<footer>", "<end>", "<down>"], en: ["<bottom>", "<footer>", "<end>", "<down>"] },
      answer: 1,
      explanation: { tj: "Теги <footer> барои қисми поёнии саҳифа ё як бахш истифода мешавад.", ru: "Тег <footer> используется для нижней части страницы или отдельного раздела.", en: "The <footer> tag is used for the bottom part of a page or a section." }
    },
    {
      id: 32,
      question: { tj: "Кадом тег барои сарлавҳаи асосӣ истифода мешавад?", ru: "Какой тег используется для главного заголовка?", en: "Which tag is used for the main heading?" },
      options: { tj: ["<p>", "<h1>", "<div>", "<span>"], ru: ["<p>", "<h1>", "<div>", "<span>"], en: ["<p>", "<h1>", "<div>", "<span>"] },
      answer: 1,
      explanation: { tj: "Теги h1 барои сарлавҳаи сатҳи якум истифода мешавад.", ru: "Тег h1 используется для заголовка первого уровня.", en: "The h1 tag is used for a level-one heading." }
    },
    {
      id: 33,
      question: { tj: "Кадом тег барои параграф истифода мешавад?", ru: "Какой тег используется для абзаца?", en: "Which tag is used for a paragraph?" },
      options: { tj: ["<text>", "<paragraph>", "<p>", "<title>"], ru: ["<text>", "<paragraph>", "<p>", "<title>"], en: ["<text>", "<paragraph>", "<p>", "<title>"] },
      answer: 2,
      explanation: { tj: "Теги p барои навиштани параграф истифода мешавад.", ru: "Тег p используется для написания абзаца.", en: "The p tag is used to write a paragraph." }
    },
    {
      id: 34,
      question: { tj: "Кадом тег барои сохтани пайванд истифода мешавад?", ru: "Какой тег используется для создания ссылки?", en: "Which tag is used to create a link?" },
      options: { tj: ["<a>", "<link>", "<href>", "<url>"], ru: ["<a>", "<link>", "<href>", "<url>"], en: ["<a>", "<link>", "<href>", "<url>"] },
      answer: 0,
      explanation: { tj: "Теги a барои сохтани пайванд истифода мешавад.", ru: "Тег a используется для создания ссылки.", en: "The a tag is used to create a link." }
    },
    {
      id: 35,
      question: { tj: "Кадом атрибут суроғаи пайвандро муайян мекунад?", ru: "Какой атрибут определяет адрес ссылки?", en: "Which attribute specifies the link address?" },
      options: { tj: ["src", "href", "alt", "link"], ru: ["src", "href", "alt", "link"], en: ["src", "href", "alt", "link"] },
      answer: 1,
      explanation: { tj: "Атрибути href суроғаи пайвандро нигоҳ медорад.", ru: "Атрибут href хранит адрес ссылки.", en: "The href attribute holds the link address." }
    },
    {
      id: 36,
      question: { tj: "Кадом тег барои гузоштани тасвир истифода мешавад?", ru: "Какой тег используется для вставки изображения?", en: "Which tag is used to insert an image?" },
      options: { tj: ["<image>", "<picture>", "<img>", "<photo>"], ru: ["<image>", "<picture>", "<img>", "<photo>"], en: ["<image>", "<picture>", "<img>", "<photo>"] },
      answer: 2,
      explanation: { tj: "Теги img барои нишон додани тасвир истифода мешавад.", ru: "Тег img используется для отображения изображения.", en: "The img tag is used to display an image." }
    },
    {
      id: 37,
      question: { tj: "Кадом атрибут матни ивазкунандаи тасвирро муайян мекунад?", ru: "Какой атрибут определяет альтернативный текст изображения?", en: "Which attribute specifies the alternative text of an image?" },
      options: { tj: ["alt", "title", "text", "description"], ru: ["alt", "title", "text", "description"], en: ["alt", "title", "text", "description"] },
      answer: 0,
      explanation: { tj: "Атрибути alt матни алтернативии тасвирро муайян мекунад.", ru: "Атрибут alt определяет альтернативный текст изображения.", en: "The alt attribute specifies the alternative text of the image." }
    },
    {
      id: 38,
      question: { tj: "Кадом тег барои рӯйхати рақамдор истифода мешавад?", ru: "Какой тег используется для нумерованного списка?", en: "Which tag is used for a numbered list?" },
      options: { tj: ["<ul>", "<li>", "<ol>", "<list>"], ru: ["<ul>", "<li>", "<ol>", "<list>"], en: ["<ul>", "<li>", "<ol>", "<list>"] },
      answer: 2,
      explanation: { tj: "Теги ol рӯйхати рақамдор месозад.", ru: "Тег ol создаёт нумерованный список.", en: "The ol tag creates a numbered list." }
    },
    {
      id: 39,
      question: { tj: "Кадом тег барои сатри нави матн истифода мешавад?", ru: "Какой тег используется для новой строки текста?", en: "Which tag is used for a new line of text?" },
      options: { tj: ["<break>", "<br>", "<newline>", "<hr>"], ru: ["<break>", "<br>", "<newline>", "<hr>"], en: ["<break>", "<br>", "<newline>", "<hr>"] },
      answer: 1,
      explanation: { tj: "Теги br сатри нав месозад.", ru: "Тег br создаёт новую строку.", en: "The br tag creates a new line." }
    }
  ],
  "CSS": [
    {
      id: 1,
      question: { tj: "CSS барои чӣ истифода мешавад?", ru: "Для чего используется CSS?", en: "What is CSS used for?" },
      options: {
        tj: ["Барои дизайн ва намуди вебсайт", "Барои сохтани базаи маълумот", "Барои сохтани сервер", "Барои насби Windows"],
        ru: ["Для дизайна и внешнего вида веб-сайта", "Для создания базы данных", "Для создания сервера", "Для установки Windows"],
        en: ["For the design and appearance of a website", "For creating a database", "For creating a server", "For installing Windows"]
      },
      answer: 0,
      explanation: { tj: "CSS намуди элементҳои HTML-ро муайян мекунад.", ru: "CSS определяет внешний вид элементов HTML.", en: "CSS defines the appearance of HTML elements." }
    },
    {
      id: 2,
      question: { tj: "Кадом property ранги матнро тағйир медиҳад?", ru: "Какое свойство (property) изменяет цвет текста?", en: "Which property changes the text color?" },
      options: { tj: ["background", "color", "font-size", "display"], ru: ["background", "color", "font-size", "display"], en: ["background", "color", "font-size", "display"] },
      answer: 1,
      explanation: { tj: "Property color ранги матнро муайян мекунад.", ru: "Свойство color определяет цвет текста.", en: "The color property defines the text color." }
    },
    {
      id: 3,
      question: { tj: "Кадом property ранги заминаро тағйир медиҳад?", ru: "Какое свойство (property) изменяет цвет фона?", en: "Which property changes the background color?" },
      options: { tj: ["background-color", "text-color", "color-bg", "bg"], ru: ["background-color", "text-color", "color-bg", "bg"], en: ["background-color", "text-color", "color-bg", "bg"] },
      answer: 0,
      explanation: { tj: "background-color ранги заминаи элементро муайян мекунад.", ru: "background-color определяет цвет фона элемента.", en: "background-color defines the background color of an element." }
    },
    {
      id: 4,
      question: { tj: "Кадом property андозаи матнро тағйир медиҳад?", ru: "Какое свойство (property) изменяет размер текста?", en: "Which property changes the text size?" },
      options: { tj: ["font-style", "text-size", "font-size", "size"], ru: ["font-style", "text-size", "font-size", "size"], en: ["font-style", "text-size", "font-size", "size"] },
      answer: 2,
      explanation: { tj: "font-size андозаи матнро муайян мекунад.", ru: "font-size определяет размер текста.", en: "font-size defines the text size." }
    },
    {
      id: 5,
      question: { tj: "Кадом display элементҳоро ба flex container табдил медиҳад?", ru: "Какое значение display превращает элемент во flex container?", en: "Which display value turns an element into a flex container?" },
      options: { tj: ["block", "inline", "flex", "none"], ru: ["block", "inline", "flex", "none"], en: ["block", "inline", "flex", "none"] },
      answer: 2,
      explanation: { tj: "display: flex элементро ба flex container табдил медиҳад.", ru: "display: flex превращает элемент во flex container.", en: "display: flex turns an element into a flex container." }
    },
    {
      id: 6,
      question: { tj: "Кадом property фосилаи дохилии элементро муайян мекунад?", ru: "Какое свойство (property) определяет внутренний отступ элемента?", en: "Which property defines the inner spacing of an element?" },
      options: { tj: ["margin", "padding", "gap", "space"], ru: ["margin", "padding", "gap", "space"], en: ["margin", "padding", "gap", "space"] },
      answer: 1,
      explanation: { tj: "padding фосилаи дохили border-и элементро муайян мекунад.", ru: "padding определяет отступ внутри границы (border) элемента.", en: "padding defines the space inside the element's border." }
    },
    {
      id: 7,
      question: { tj: "Кадом property фосилаи берунии элементро муайян мекунад?", ru: "Какое свойство (property) определяет внешний отступ элемента?", en: "Which property defines the outer spacing of an element?" },
      options: { tj: ["padding", "border", "margin", "outside"], ru: ["padding", "border", "margin", "outside"], en: ["padding", "border", "margin", "outside"] },
      answer: 2,
      explanation: { tj: "margin фосилаи берунии элементро муайян мекунад.", ru: "margin определяет внешний отступ элемента.", en: "margin defines the outer spacing of an element." }
    },
    {
      id: 8,
      question: { tj: "Кадом property кунҷҳои элементро гирд мекунад?", ru: "Какое свойство (property) скругляет углы элемента?", en: "Which property rounds the corners of an element?" },
      options: { tj: ["border-radius", "radius", "corner", "round"], ru: ["border-radius", "radius", "corner", "round"], en: ["border-radius", "radius", "corner", "round"] },
      answer: 0,
      explanation: { tj: "border-radius кунҷҳои элементро гирд мекунад.", ru: "border-radius скругляет углы элемента.", en: "border-radius rounds the corners of an element." }
    },
    {
      id: 9,
      question: { tj: "Кадом property ғафсии ҳарфи матнро муайян мекунад?", ru: "Какое свойство (property) определяет толщину шрифта текста?", en: "Which property defines the font weight of the text?" },
      options: { tj: ["font-weight", "font-bold", "text-weight", "weight"], ru: ["font-weight", "font-bold", "text-weight", "weight"], en: ["font-weight", "font-bold", "text-weight", "weight"] },
      answer: 0,
      explanation: { tj: "font-weight ғафсии матнро муайян мекунад.", ru: "font-weight определяет толщину текста.", en: "font-weight defines the thickness of the text." }
    },
    {
      id: 10,
      question: { tj: "CSS ихтисораи чӣ аст?", ru: "Аббревиатурой чего является CSS?", en: "What does CSS stand for?" },
      options: { tj: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"], ru: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"], en: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"] },
      answer: 1,
      explanation: { tj: "CSS маънои Cascading Style Sheets дорад.", ru: "CSS означает Cascading Style Sheets.", en: "CSS stands for Cascading Style Sheets." }
    },
    {
      id: 11,
      question: { tj: "CSS барои чӣ истифода мешавад?", ru: "Для чего используется CSS?", en: "What is CSS used for?" },
      options: {
        tj: ["Барои дизайн ва намуди вебсайт", "Барои сохтани базаи маълумот", "Барои сохтани сервер", "Барои насби Windows"],
        ru: ["Для дизайна и внешнего вида веб-сайта", "Для создания базы данных", "Для создания сервера", "Для установки Windows"],
        en: ["For the design and appearance of a website", "For creating a database", "For creating a server", "For installing Windows"]
      },
      answer: 0,
      explanation: { tj: "CSS намуди элементҳои HTML-ро муайян мекунад.", ru: "CSS определяет внешний вид элементов HTML.", en: "CSS defines the appearance of HTML elements." }
    },
    {
      id: 12,
      question: { tj: "Кӯтоҳшудаи калимаи CSS чист?", ru: "Что означает сокращение CSS?", en: "What is the abbreviation CSS short for?" },
      options: { tj: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], ru: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], en: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"] },
      answer: 1,
      explanation: { tj: "CSS маънои Cascading Style Sheets (Ҷадвалҳои сабкҳои пайдарпай)-ро дорад.", ru: "CSS означает Cascading Style Sheets (каскадные таблицы стилей).", en: "CSS stands for Cascading Style Sheets." }
    },
    {
      id: 13,
      question: { tj: "Кадом теги HTML барои пайваст кардани файли берунаи CSS истифода мешавад?", ru: "Какой HTML-тег используется для подключения внешнего файла CSS?", en: "Which HTML tag is used to link an external CSS file?" },
      options: { tj: ["<script>", "<style>", "<link>", "<css>"], ru: ["<script>", "<style>", "<link>", "<css>"], en: ["<script>", "<style>", "<link>", "<css>"] },
      answer: 2,
      explanation: { tj: "Теги <link rel=\"stylesheet\" href=\"style.css\"> барои пайваст кардани файли CSS хизмат мекунад.", ru: "Тег <link rel=\"stylesheet\" href=\"style.css\"> служит для подключения файла CSS.", en: "The <link rel=\"stylesheet\" href=\"style.css\"> tag is used to link a CSS file." }
    },
    {
      id: 14,
      question: { tj: "Синфро (Class) дар CSS чӣ гуна интихоб мекунанд?", ru: "Как выбирается класс (Class) в CSS?", en: "How is a class selected in CSS?" },
      options: {
        tj: ["Бо истифода аз нуқта (.)", "Бо истифода аз реш (#)", "Бо истифода аз ситорача (*)", "Бо истифода аз доллар ($)"],
        ru: ["С помощью точки (.)", "С помощью решётки (#)", "С помощью звёздочки (*)", "С помощью доллара ($)"],
        en: ["Using a dot (.)", "Using a hash (#)", "Using an asterisk (*)", "Using a dollar sign ($)"]
      },
      answer: 0,
      explanation: { tj: "Селектори class дар CSS бо нуқта оғоз меёбад, масалан: .my-class.", ru: "Селектор класса в CSS начинается с точки, например: .my-class.", en: "A class selector in CSS starts with a dot, for example: .my-class." }
    },
    {
      id: 15,
      question: { tj: "Идентификаторро (ID) дар CSS чӣ гуна интихоб мекунанд?", ru: "Как выбирается идентификатор (ID) в CSS?", en: "How is an identifier (ID) selected in CSS?" },
      options: {
        tj: ["Бо истифода аз нуқта (.)", "Бо истифода аз реш (#)", "Бо истифода аз аломати @", "Бо истифода аз дефис (-)"],
        ru: ["С помощью точки (.)", "С помощью решётки (#)", "С помощью знака @", "С помощью дефиса (-)"],
        en: ["Using a dot (.)", "Using a hash (#)", "Using the @ sign", "Using a hyphen (-)"]
      },
      answer: 1,
      explanation: { tj: "Селектори ID дар CSS бо аломати реш оғоз меёбад, масалан: #my-id.", ru: "Селектор ID в CSS начинается со знака решётки, например: #my-id.", en: "An ID selector in CSS starts with a hash sign, for example: #my-id." }
    },
    {
      id: 16,
      question: { tj: "Кадом хосият (property) барои тағйир додани ранги матн истифода мешавад?", ru: "Какое свойство (property) используется для изменения цвета текста?", en: "Which property is used to change the text color?" },
      options: { tj: ["text-color", "font-color", "color", "background-color"], ru: ["text-color", "font-color", "color", "background-color"], en: ["text-color", "font-color", "color", "background-color"] },
      answer: 2,
      explanation: { tj: "Хосияти 'color' барои муайян кардани ранги матн хизмат мекунад.", ru: "Свойство 'color' служит для определения цвета текста.", en: "The 'color' property is used to define the text color." }
    },
    {
      id: 17,
      question: { tj: "Кадом хосият барои тағйир додани ранги фони (background) элемент истифода мешавад?", ru: "Какое свойство используется для изменения цвета фона (background) элемента?", en: "Which property is used to change the background color of an element?" },
      options: { tj: ["color", "bg-color", "background-color", "fill-color"], ru: ["color", "bg-color", "background-color", "fill-color"], en: ["color", "bg-color", "background-color", "fill-color"] },
      answer: 2,
      explanation: { tj: "Хосияти 'background-color' барои гузоштани ранги фон хизмат мекунад.", ru: "Свойство 'background-color' служит для установки цвета фона.", en: "The 'background-color' property is used to set the background color." }
    },
    {
      id: 18,
      question: { tj: "Кадом хосият андозаи шрифтро тағйир медиҳад?", ru: "Какое свойство изменяет размер шрифта?", en: "Which property changes the font size?" },
      options: { tj: ["font-size", "text-size", "font-style", "text-style"], ru: ["font-size", "text-size", "font-style", "text-style"], en: ["font-size", "text-size", "font-style", "text-style"] },
      answer: 0,
      explanation: { tj: "Андозаи шрифт бо хосияти 'font-size' танзим карда мешавад.", ru: "Размер шрифта задаётся свойством 'font-size'.", en: "The font size is set with the 'font-size' property." }
    },
    {
      id: 19,
      question: { tj: "Барои ғафс кардани матн (bold) кадом хосият истифода мешавад?", ru: "Какое свойство используется, чтобы сделать текст жирным (bold)?", en: "Which property is used to make text bold?" },
      options: { tj: ["font-weight: bold;", "font-style: bold;", "text-decoration: bold;", "text-transform: bold;"], ru: ["font-weight: bold;", "font-style: bold;", "text-decoration: bold;", "text-transform: bold;"], en: ["font-weight: bold;", "font-style: bold;", "text-decoration: bold;", "text-transform: bold;"] },
      answer: 0,
      explanation: { tj: "Хосияти 'font-weight: bold;' барои ғафс кардани ҳарфҳо истифода мешавад.", ru: "Свойство 'font-weight: bold;' используется для выделения букв жирным.", en: "The 'font-weight: bold;' property is used to make letters bold." }
    },
    {
      id: 20,
      question: { tj: "Кадом хосият барои хати зери матнро гирифтан ё илова кардан истифода мешавад?", ru: "Какое свойство используется для удаления или добавления линии под текстом?", en: "Which property is used to remove or add the line under text?" },
      options: { tj: ["text-style", "text-decoration", "font-style", "text-align"], ru: ["text-style", "text-decoration", "font-style", "text-align"], en: ["text-style", "text-decoration", "font-style", "text-align"] },
      answer: 1,
      explanation: { tj: "Хосияти 'text-decoration: underline;' хати зери матн ва 'text-decoration: none;' хатро пинҳон мекунад.", ru: "Свойство 'text-decoration: underline;' добавляет линию под текстом, а 'text-decoration: none;' скрывает её.", en: "The 'text-decoration: underline;' property adds a line under the text and 'text-decoration: none;' hides it." }
    },
    {
      id: 21,
      question: { tj: "Фосилаи дохилии (padding) элементро кадом хосият танзим мекунад?", ru: "Какое свойство задаёт внутренний отступ (padding) элемента?", en: "Which property sets the inner spacing (padding) of an element?" },
      options: { tj: ["margin", "padding", "border", "spacing"], ru: ["margin", "padding", "border", "spacing"], en: ["margin", "padding", "border", "spacing"] },
      answer: 1,
      explanation: { tj: "Padding ин фосилаи байни мундариҷа (content) ва чаҳорчӯбаи (border) элемент мебошад.", ru: "Padding — это отступ между содержимым (content) и рамкой (border) элемента.", en: "Padding is the space between the content and the border of an element." }
    },
    {
      id: 22,
      question: { tj: "Фосилаи берунаи (margin) элементро кадом хосият танзим мекунад?", ru: "Какое свойство задаёт внешний отступ (margin) элемента?", en: "Which property sets the outer spacing (margin) of an element?" },
      options: { tj: ["padding", "margin", "outline", "border"], ru: ["padding", "margin", "outline", "border"], en: ["padding", "margin", "outline", "border"] },
      answer: 1,
      explanation: { tj: "Margin ин фосилаи берун аз чаҳорчӯбаи (border) элемент мебошад.", ru: "Margin — это отступ снаружи рамки (border) элемента.", en: "Margin is the space outside the border of an element." }
    },
    {
      id: 23,
      question: { tj: "Синтаксиси дурусти навиштани шарҳ (comment) дар CSS кадом аст?", ru: "Какой синтаксис правильный для написания комментария (comment) в CSS?", en: "What is the correct syntax for writing a comment in CSS?" },
      options: {
        tj: ["// ин шарҳ аст", "<!-- ин шарҳ аст -->", "/* ин шарҳ аст */", "' ин шарҳ аст"],
        ru: ["// это комментарий", "<!-- это комментарий -->", "/* это комментарий */", "' это комментарий"],
        en: ["// this is a comment", "<!-- this is a comment -->", "/* this is a comment */", "' this is a comment"]
      },
      answer: 2,
      explanation: { tj: "Шарҳҳо дар CSS байни /* ва */ навишта мешаванд.", ru: "Комментарии в CSS пишутся между /* и */.", en: "Comments in CSS are written between /* and */." }
    },
    {
      id: 24,
      question: { tj: "Агар хоҳем, ки ҳамаи пайвандҳо (links) бе хати зерин бошанд, чӣ менависем?", ru: "Что нужно написать, чтобы все ссылки (links) были без подчёркивания?", en: "What do we write if we want all links to have no underline?" },
      options: { tj: ["a { text-decoration: none; }", "a { text-link: none; }", "a { underline: none; }", "a { font-style: no-underline; }"], ru: ["a { text-decoration: none; }", "a { text-link: none; }", "a { underline: none; }", "a { font-style: no-underline; }"], en: ["a { text-decoration: none; }", "a { text-link: none; }", "a { underline: none; }", "a { font-style: no-underline; }"] },
      answer: 0,
      explanation: { tj: "'text-decoration: none;' хати зери алоқаҳоро нобуд мекунад.", ru: "'text-decoration: none;' убирает подчёркивание у ссылок.", en: "'text-decoration: none;' removes the underline from links." }
    },
    {
      id: 25,
      question: { tj: "Кадом хосият барои равшании (шаффофият)-и элемент масъул аст?", ru: "Какое свойство отвечает за прозрачность элемента?", en: "Which property is responsible for the transparency of an element?" },
      options: { tj: ["visibility", "opacity", "display", "filter"], ru: ["visibility", "opacity", "display", "filter"], en: ["visibility", "opacity", "display", "filter"] },
      answer: 1,
      explanation: { tj: "Хосияти 'opacity' дараҷаи шаффофияти элементро аз 0.0 то 1.0 муайян мекунад.", ru: "Свойство 'opacity' определяет степень прозрачности элемента от 0.0 до 1.0.", en: "The 'opacity' property defines the transparency level of an element from 0.0 to 1.0." }
    },
    {
      id: 26,
      question: { tj: "Барои моил (курсив) кардани матн кадом хосият истифода мешавад?", ru: "Какое свойство используется, чтобы сделать текст курсивным?", en: "Which property is used to make text italic?" },
      options: { tj: ["font-weight: italic;", "font-style: italic;", "text-transform: italic;", "font-variant: italic;"], ru: ["font-weight: italic;", "font-style: italic;", "text-transform: italic;", "font-variant: italic;"], en: ["font-weight: italic;", "font-style: italic;", "text-transform: italic;", "font-variant: italic;"] },
      answer: 1,
      explanation: { tj: "Хосияти 'font-style: italic;' барои курсив кардани матн истифода мешавад.", ru: "Свойство 'font-style: italic;' используется, чтобы сделать текст курсивным.", en: "The 'font-style: italic;' property is used to make text italic." }
    },
    {
      id: 27,
      question: { tj: "Кадом хосият барои сохтани чаҳорчӯба (рамка) атрофи элемент истифода мешавад?", ru: "Какое свойство используется для создания рамки вокруг элемента?", en: "Which property is used to create a frame (border) around an element?" },
      options: { tj: ["outline", "border", "padding", "margin"], ru: ["outline", "border", "padding", "margin"], en: ["outline", "border", "padding", "margin"] },
      answer: 1,
      explanation: { tj: "Хосияти 'border' чаҳорчӯбаи элементро танзим мекунад.", ru: "Свойство 'border' настраивает рамку элемента.", en: "The 'border' property sets the frame of an element." }
    },
    {
      id: 28,
      question: { tj: "Кадом қимати хосияти 'position' элементро нисбат ба тирезаи браузер беҳаракат мекунад?", ru: "Какое значение свойства 'position' фиксирует элемент относительно окна браузера?", en: "Which value of the 'position' property fixes an element relative to the browser window?" },
      options: { tj: ["relative", "absolute", "fixed", "static"], ru: ["relative", "absolute", "fixed", "static"], en: ["relative", "absolute", "fixed", "static"] },
      answer: 2,
      explanation: { tj: "'position: fixed;' элементро дар як ҷои экран маҳкам мекунад, ҳатто ҳангоми прокрутка.", ru: "'position: fixed;' закрепляет элемент в одном месте экрана, даже при прокрутке.", en: "'position: fixed;' keeps the element in one place on the screen, even when scrolling." }
    },
    {
      id: 29,
      question: { tj: "Кадом селектор ба ҳамаи элементҳои саҳифа татбиқ мегардад?", ru: "Какой селектор применяется ко всем элементам страницы?", en: "Which selector applies to all elements on the page?" },
      options: { tj: ["#", ".", "*", "all"], ru: ["#", ".", "*", "all"], en: ["#", ".", "*", "all"] },
      answer: 2,
      explanation: { tj: "Селектори универсалии '*' ба ҳамаи элементҳо дахл дорад.", ru: "Универсальный селектор '*' относится ко всем элементам.", en: "The universal selector '*' applies to all elements." }
    },
    {
      id: 30,
      question: { tj: "Кадом хосият навъи гардиши курссорро (сичқонча)-ро ҳангоми овардан ба болои элемент тағйир медиҳад?", ru: "Какое свойство изменяет вид курсора (мыши) при наведении на элемент?", en: "Which property changes the type of the mouse cursor when hovering over an element?" },
      options: { tj: ["mouse-pointer", "cursor", "pointer-style", "hover"], ru: ["mouse-pointer", "cursor", "pointer-style", "hover"], en: ["mouse-pointer", "cursor", "pointer-style", "hover"] },
      answer: 1,
      explanation: { tj: "Хосияти 'cursor' (масалан: 'cursor: pointer;') намуди тирчаи сичқончаро тағйир медиҳад.", ru: "Свойство 'cursor' (например: 'cursor: pointer;') изменяет вид стрелки мыши.", en: "The 'cursor' property (for example: 'cursor: pointer;') changes the look of the mouse pointer." }
    },
    {
      id: 31,
      question: { tj: "Кадом хосият сарҳадҳои ҷадвалро (table borders) ба ҳам мепайвандад?", ru: "Какое свойство объединяет границы таблицы (table borders)?", en: "Which property merges table borders together?" },
      options: { tj: ["border-spacing: collapse;", "border-collapse: collapse;", "table-border: single;", "border-style: join;"], ru: ["border-spacing: collapse;", "border-collapse: collapse;", "table-border: single;", "border-style: join;"], en: ["border-spacing: collapse;", "border-collapse: collapse;", "table-border: single;", "border-style: join;"] },
      answer: 1,
      explanation: { tj: "'border-collapse: collapse;' ду хати сарҳади ҷадвалро ба як хат табдил медиҳад.", ru: "'border-collapse: collapse;' превращает две линии границы таблицы в одну.", en: "'border-collapse: collapse;' turns two table border lines into a single line." }
    },
    {
      id: 32,
      question: { tj: "Кадом псевдокласс ҳангоми гузоштани тирчаи сичқонча ба болои элемент фаъол мешавад?", ru: "Какой псевдокласс активируется при наведении указателя мыши на элемент?", en: "Which pseudo-class is activated when the mouse pointer is placed over an element?" },
      options: { tj: [":active", ":hover", ":focus", ":visited"], ru: [":active", ":hover", ":focus", ":visited"], en: [":active", ":hover", ":focus", ":visited"] },
      answer: 1,
      explanation: { tj: "Псевдокласси ':hover' ҳангоми болои элемент овардани курсор кор мекунад.", ru: "Псевдокласс ':hover' срабатывает при наведении курсора на элемент.", en: "The ':hover' pseudo-class works when the cursor is moved over an element." }
    },
    {
      id: 33,
      question: { tj: "Кадом хосият барои пинҳон кардани элемент истифода мешавад, ба тавре ки ҷои он холӣ намонад?", ru: "Какое свойство используется для скрытия элемента так, чтобы его место не оставалось пустым?", en: "Which property is used to hide an element so that its space is not left empty?" },
      options: { tj: ["visibility: hidden;", "display: none;", "opacity: 0;", "position: absolute;"], ru: ["visibility: hidden;", "display: none;", "opacity: 0;", "position: absolute;"], en: ["visibility: hidden;", "display: none;", "opacity: 0;", "position: absolute;"] },
      answer: 1,
      explanation: { tj: "'display: none;' элементро пурра аз сохтор пинҳон мекунад ва ҷои онро мепӯшонад.", ru: "'display: none;' полностью убирает элемент из структуры и освобождает его место.", en: "'display: none;' removes the element from the layout completely and frees its space." }
    },
    {
      id: 34,
      question: { tj: "Кадом хосият элементро пинҳон мекунад, вале ҷои онро дар саҳифа нигоҳ медорад?", ru: "Какое свойство скрывает элемент, но сохраняет его место на странице?", en: "Which property hides an element but keeps its space on the page?" },
      options: { tj: ["display: none;", "visibility: hidden;", "opacity: 0;", "background: transparent;"], ru: ["display: none;", "visibility: hidden;", "opacity: 0;", "background: transparent;"], en: ["display: none;", "visibility: hidden;", "opacity: 0;", "background: transparent;"] },
      answer: 1,
      explanation: { tj: "'visibility: hidden;' элементро ноаён мекунад, аммо ҷои ишғолкардааш холӣ мемонад.", ru: "'visibility: hidden;' делает элемент невидимым, но занимаемое им место остаётся пустым.", en: "'visibility: hidden;' makes the element invisible, but the space it occupies stays empty." }
    },
    {
      id: 35,
      question: { tj: "Хосияти 'z-index' барои чӣ истифода мешавад?", ru: "Для чего используется свойство 'z-index'?", en: "What is the 'z-index' property used for?" },
      options: {
        tj: ["Барои танзими пайдарпайии қабатҳои элементҳо (stack order)", "Барои масштаби элемент", "Барои гардонидани элемент (rotate)", "Барои муайян кардани васеъгии элемент"],
        ru: ["Для настройки порядка наложения слоёв элементов (stack order)", "Для масштабирования элемента", "Для поворота элемента (rotate)", "Для определения ширины элемента"],
        en: ["To set the stacking order of element layers (stack order)", "To scale an element", "To rotate an element", "To define the width of an element"]
      },
      answer: 0,
      explanation: { tj: "z-index муайян мекунад, кадом элемент дар болои кадоми дигар қарор мегирад.", ru: "z-index определяет, какой элемент располагается поверх другого.", en: "z-index determines which element is placed on top of another." }
    },
    {
      id: 36,
      question: { tj: "Кадом хосият барои рост кардани матн (дар марказ, ба чап, ба рост) хизмат мекунад?", ru: "Какое свойство служит для выравнивания текста (по центру, по левому краю, по правому краю)?", en: "Which property is used to align text (center, left, right)?" },
      options: { tj: ["text-align", "vertical-align", "text-indent", "font-align"], ru: ["text-align", "vertical-align", "text-indent", "font-align"], en: ["text-align", "vertical-align", "text-indent", "font-align"] },
      answer: 0,
      explanation: { tj: "'text-align' матнро ба чап (left), ба рост (right) ё ба марказ (center) баробар мекунад.", ru: "'text-align' выравнивает текст по левому краю (left), по правому краю (right) или по центру (center).", en: "'text-align' aligns text to the left, to the right or to the center." }
    },
    {
      id: 37,
      question: { tj: "Кадом хосияти Flexbox барои ҷойгиркунии элементҳо дар меҳвари асосӣ истифода мешавад?", ru: "Какое свойство Flexbox используется для расположения элементов по главной оси?", en: "Which Flexbox property is used to position elements along the main axis?" },
      options: { tj: ["align-items", "justify-content", "flex-direction", "align-content"], ru: ["align-items", "justify-content", "flex-direction", "align-content"], en: ["align-items", "justify-content", "flex-direction", "align-content"] },
      answer: 1,
      explanation: { tj: "'justify-content' элементҳои flex-ро дар меҳвари асосӣ (main axis) ҷойгир мекунад.", ru: "'justify-content' располагает flex-элементы по главной оси (main axis).", en: "'justify-content' positions flex items along the main axis." }
    },
    {
      id: 38,
      question: { tj: "Кадом хосияти CSS барои мудаввар кардани кунҷҳои (кунҷҳои мудаввар) элемент истифода мешавад?", ru: "Какое свойство CSS используется для скругления углов элемента?", en: "Which CSS property is used to round the corners of an element?" },
      options: { tj: ["border-corner", "border-radius", "box-shadow", "corner-shape"], ru: ["border-corner", "border-radius", "box-shadow", "corner-shape"], en: ["border-corner", "border-radius", "box-shadow", "corner-shape"] },
      answer: 1,
      explanation: { tj: "'border-radius' кунҷҳои рамкаро ҳамвор ва мудаввар мекунад.", ru: "'border-radius' делает углы рамки плавными и скруглёнными.", en: "'border-radius' makes the corners of the border smooth and rounded." }
    },
    {
      id: 39,
      question: { tj: "Кадом технологияи CSS барои сохтани сеткаҳои 2-ченака (сутунҳо ва сатрҳо) истифода мешавад?", ru: "Какая технология CSS используется для создания двумерных сеток (столбцы и строки)?", en: "Which CSS technology is used to create 2-dimensional grids (columns and rows)?" },
      options: { tj: ["Flexbox", "CSS Grid", "Float", "Positioning"], ru: ["Flexbox", "CSS Grid", "Float", "Positioning"], en: ["Flexbox", "CSS Grid", "Float", "Positioning"] },
      answer: 1,
      explanation: { tj: "CSS Grid барои сохтани сохторҳои мураккаби дученака (Grid layout) хизмат мекунад.", ru: "CSS Grid служит для создания сложных двумерных структур (Grid layout).", en: "CSS Grid is used to build complex two-dimensional structures (Grid layout)." }
    },
    {
      id: 40,
      question: { tj: "Барои мутобиқ сохтани вебсайт ба экранҳои гуногун (responsive design) кадом восита истифода мешавад?", ru: "Какое средство используется для адаптации веб-сайта к разным экранам (responsive design)?", en: "Which tool is used to adapt a website to different screens (responsive design)?" },
      options: { tj: ["@media queries", "@keyframes", "@import", "@font-face"], ru: ["@media queries", "@keyframes", "@import", "@font-face"], en: ["@media queries", "@keyframes", "@import", "@font-face"] },
      answer: 0,
      explanation: { tj: "Директиваи '@media' имкон медиҳад, ки CSS вобаста ба андозаи экрани корбар тағйир ёбад.", ru: "Директива '@media' позволяет изменять CSS в зависимости от размера экрана пользователя.", en: "The '@media' directive allows CSS to change depending on the size of the user's screen." }
    }
  ],
  "Tailwind": [
    {
      id: 1,
      question: { tj: "Tailwind CSS чист?", ru: "Что такое Tailwind CSS?", en: "What is Tailwind CSS?" },
      options: {
        tj: ["JavaScript framework", "Utility-first CSS framework", "Базаи маълумот", "Забони барномасозӣ"],
        ru: ["JavaScript framework", "Utility-first CSS framework", "База данных", "Язык программирования"],
        en: ["JavaScript framework", "Utility-first CSS framework", "Database", "Programming language"]
      },
      answer: 1,
      explanation: { tj: "Tailwind CSS framework-и utility-first барои навиштани CSS мебошад.", ru: "Tailwind CSS — это utility-first framework для написания CSS.", en: "Tailwind CSS is a utility-first framework for writing CSS." }
    },
    {
      id: 2,
      question: { tj: "Кадом синф барои ранги заминаи сурх истифода мешавад?", ru: "Какой класс используется для красного цвета фона?", en: "Which class is used for a red background color?" },
      options: { tj: ["bg-red", "bg-red-500", "background-red", "color-red"], ru: ["bg-red", "bg-red-500", "background-red", "color-red"], en: ["bg-red", "bg-red-500", "background-red", "color-red"] },
      answer: 1,
      explanation: { tj: "Дар Tailwind синфҳои ранг бо намунаи bg-{color}-{shade} навишта мешаванд, масалан bg-red-500.", ru: "В Tailwind классы цвета записываются по шаблону bg-{color}-{shade}, например bg-red-500.", en: "In Tailwind, color classes are written using the bg-{color}-{shade} pattern, for example bg-red-500." }
    },
    {
      id: 3,
      question: { tj: "Кадом синф барои марказонидани матн истифода мешавад?", ru: "Какой класс используется для центрирования текста?", en: "Which class is used to center text?" },
      options: { tj: ["text-center", "center-text", "align-center", "text-middle"], ru: ["text-center", "center-text", "align-center", "text-middle"], en: ["text-center", "center-text", "align-center", "text-middle"] },
      answer: 0,
      explanation: { tj: "Синфи text-center матнро дар маркази элемент ҷойгир мекунад.", ru: "Класс text-center размещает текст по центру элемента.", en: "The text-center class places the text in the center of the element." }
    },
    {
      id: 4,
      question: { tj: "Кадом синф барои эҷоди Flexbox истифода мешавад?", ru: "Какой класс используется для создания Flexbox?", en: "Which class is used to create a Flexbox?" },
      options: { tj: ["display-flex", "flex", "d-flex", "flexbox"], ru: ["display-flex", "flex", "d-flex", "flexbox"], en: ["display-flex", "flex", "d-flex", "flexbox"] },
      answer: 1,
      explanation: { tj: "Синфи flex элементро ба контейнери Flexbox табдил медиҳад.", ru: "Класс flex превращает элемент в контейнер Flexbox.", en: "The flex class turns an element into a Flexbox container." }
    },
    {
      id: 5,
      question: { tj: "Кадом синф барои фосилаи дохилӣ (padding) аз ҳама тарафҳо истифода мешавад?", ru: "Какой класс используется для внутреннего отступа (padding) со всех сторон?", en: "Which class is used for inner spacing (padding) on all sides?" },
      options: { tj: ["p-4", "m-4", "px-4", "py-4"], ru: ["p-4", "m-4", "px-4", "py-4"], en: ["p-4", "m-4", "px-4", "py-4"] },
      answer: 0,
      explanation: { tj: "p-4 ба ҳама тарафҳо padding илова мекунад (1rem).", ru: "p-4 добавляет padding со всех сторон (1rem).", en: "p-4 adds padding on all sides (1rem)." }
    },
    {
      id: 6,
      question: { tj: "Кадом синф барои фосилаи беруна (margin) аз боло истифода мешавад?", ru: "Какой класс используется для внешнего отступа (margin) сверху?", en: "Which class is used for outer spacing (margin) at the top?" },
      options: { tj: ["mt-4", "mb-4", "ml-4", "mr-4"], ru: ["mt-4", "mb-4", "ml-4", "mr-4"], en: ["mt-4", "mb-4", "ml-4", "mr-4"] },
      answer: 0,
      explanation: { tj: "mt-4 маънои margin-top: 1rem аст.", ru: "mt-4 означает margin-top: 1rem.", en: "mt-4 means margin-top: 1rem." }
    },
    {
      id: 7,
      question: { tj: "Кадом префикс барои ҳолати hover истифода мешавад?", ru: "Какой префикс используется для состояния hover?", en: "Which prefix is used for the hover state?" },
      options: { tj: ["hover:", "onhover:", "h:", "mouse:"], ru: ["hover:", "onhover:", "h:", "mouse:"], en: ["hover:", "onhover:", "h:", "mouse:"] },
      answer: 0,
      explanation: { tj: "Префикси hover: синфро танҳо ҳангоми hover фаъол мекунад, масалан hover:bg-blue-500.", ru: "Префикс hover: активирует класс только при наведении (hover), например hover:bg-blue-500.", en: "The hover: prefix activates the class only on hover, for example hover:bg-blue-500." }
    },
    {
      id: 8,
      question: { tj: "Кадом синф барои эҷоди Grid истифода мешавад?", ru: "Какой класс используется для создания Grid?", en: "Which class is used to create a Grid?" },
      options: { tj: ["grid", "display-grid", "d-grid", "css-grid"], ru: ["grid", "display-grid", "d-grid", "css-grid"], en: ["grid", "display-grid", "d-grid", "css-grid"] },
      answer: 0,
      explanation: { tj: "Синфи grid элементро ба контейнери CSS Grid табдил медиҳад.", ru: "Класс grid превращает элемент в контейнер CSS Grid.", en: "The grid class turns an element into a CSS Grid container." }
    },
    {
      id: 9,
      question: { tj: "Кадом синф барои 3 сутун дар Grid истифода мешавад?", ru: "Какой класс используется для 3 столбцов в Grid?", en: "Which class is used for 3 columns in a Grid?" },
      options: { tj: ["grid-cols-3", "cols-3", "grid-3", "columns-3"], ru: ["grid-cols-3", "cols-3", "grid-3", "columns-3"], en: ["grid-cols-3", "cols-3", "grid-3", "columns-3"] },
      answer: 0,
      explanation: { tj: "grid-cols-3 се сутунро дар контейнери Grid эҷод мекунад.", ru: "grid-cols-3 создаёт три столбца в контейнере Grid.", en: "grid-cols-3 creates three columns in a Grid container." }
    },
    {
      id: 10,
      question: { tj: "Кадом синф барои андозаи шрифти калон истифода мешавад?", ru: "Какой класс используется для крупного размера шрифта?", en: "Which class is used for a large font size?" },
      options: { tj: ["text-lg", "font-large", "size-lg", "text-big"], ru: ["text-lg", "font-large", "size-lg", "text-big"], en: ["text-lg", "font-large", "size-lg", "text-big"] },
      answer: 0,
      explanation: { tj: "text-lg андозаи шрифтро калонтар мекунад (1.125rem).", ru: "text-lg увеличивает размер шрифта (1.125rem).", en: "text-lg makes the font size larger (1.125rem)." }
    },
    {
      id: 11,
      question: { tj: "Кадом синф барои ғафсии шрифт (bold) истифода мешавад?", ru: "Какой класс используется для жирности шрифта (bold)?", en: "Which class is used for font boldness (bold)?" },
      options: { tj: ["font-bold", "text-bold", "bold", "weight-bold"], ru: ["font-bold", "text-bold", "bold", "weight-bold"], en: ["font-bold", "text-bold", "bold", "weight-bold"] },
      answer: 0,
      explanation: { tj: "font-bold вазни шрифтро ба 700 мегузорад.", ru: "font-bold устанавливает насыщенность шрифта на 700.", en: "font-bold sets the font weight to 700." }
    },
    {
      id: 12,
      question: { tj: "Кадом синф барои пинҳон кардани элемент истифода мешавад?", ru: "Какой класс используется для скрытия элемента?", en: "Which class is used to hide an element?" },
      options: { tj: ["hidden", "display-none", "invisible", "none"], ru: ["hidden", "display-none", "invisible", "none"], en: ["hidden", "display-none", "invisible", "none"] },
      answer: 0,
      explanation: { tj: "hidden элементро бо display: none пинҳон мекунад.", ru: "hidden скрывает элемент с помощью display: none.", en: "hidden hides the element using display: none." }
    },
    {
      id: 13,
      question: { tj: "Кадом синф барои намоиш додани элемент ҳамчун блок истифода мешавад?", ru: "Какой класс используется для отображения элемента как блока?", en: "Which class is used to display an element as a block?" },
      options: { tj: ["block", "d-block", "display-block", "show-block"], ru: ["block", "d-block", "display-block", "show-block"], en: ["block", "d-block", "display-block", "show-block"] },
      answer: 0,
      explanation: { tj: "block элементро ба display: block табдил медиҳад.", ru: "block превращает элемент в display: block.", en: "block turns the element into display: block." }
    },
    {
      id: 14,
      question: { tj: "Кадом префикс барои экранҳои калон (lg) истифода мешавад?", ru: "Какой префикс используется для больших экранов (lg)?", en: "Which prefix is used for large screens (lg)?" },
      options: { tj: ["lg:", "large:", "l:", "big:"], ru: ["lg:", "large:", "l:", "big:"], en: ["lg:", "large:", "l:", "big:"] },
      answer: 0,
      explanation: { tj: "lg: синфро аз андозаи 1024px боло фаъол мекунад.", ru: "lg: активирует класс начиная с ширины 1024px и выше.", en: "lg: activates the class from a width of 1024px and above." }
    },
    {
      id: 15,
      question: { tj: "Кадом синф барои ранги матни сафед истифода мешавад?", ru: "Какой класс используется для белого цвета текста?", en: "Which class is used for white text color?" },
      options: { tj: ["text-white", "color-white", "font-white", "white-text"], ru: ["text-white", "color-white", "font-white", "white-text"], en: ["text-white", "color-white", "font-white", "white-text"] },
      answer: 0,
      explanation: { tj: "text-white ранги матнро сафед мекунад.", ru: "text-white делает цвет текста белым.", en: "text-white makes the text color white." }
    },
    {
      id: 16,
      question: { tj: "Кадом синф барои кунҷҳои мудаввар истифода мешавад?", ru: "Какой класс используется для скруглённых углов?", en: "Which class is used for rounded corners?" },
      options: { tj: ["rounded", "border-radius", "round", "curve"], ru: ["rounded", "border-radius", "round", "curve"], en: ["rounded", "border-radius", "round", "curve"] },
      answer: 0,
      explanation: { tj: "rounded кунҷҳои элементро мудаввар мекунад (0.25rem).", ru: "rounded скругляет углы элемента (0.25rem).", en: "rounded rounds the corners of the element (0.25rem)." }
    },
    {
      id: 17,
      question: { tj: "Кадом синф барои соя (shadow) истифода мешавад?", ru: "Какой класс используется для тени (shadow)?", en: "Which class is used for a shadow?" },
      options: { tj: ["shadow", "box-shadow", "drop-shadow", "shade"], ru: ["shadow", "box-shadow", "drop-shadow", "shade"], en: ["shadow", "box-shadow", "drop-shadow", "shade"] },
      answer: 0,
      explanation: { tj: "shadow ба элемент сояи оддӣ илова мекунад.", ru: "shadow добавляет элементу обычную тень.", en: "shadow adds a regular shadow to the element." }
    },
    {
      id: 18,
      question: { tj: "Кадом синф барои паҳнои пурра (100%) истифода мешавад?", ru: "Какой класс используется для полной ширины (100%)?", en: "Which class is used for full width (100%)?" },
      options: { tj: ["w-full", "width-full", "w-100", "full-width"], ru: ["w-full", "width-full", "w-100", "full-width"], en: ["w-full", "width-full", "w-100", "full-width"] },
      answer: 0,
      explanation: { tj: "w-full паҳнои элементро 100% мекунад.", ru: "w-full делает ширину элемента равной 100%.", en: "w-full sets the element width to 100%." }
    },
    {
      id: 19,
      question: { tj: "Кадом синф барои баландии пурра (100%) истифода мешавад?", ru: "Какой класс используется для полной высоты (100%)?", en: "Which class is used for full height (100%)?" },
      options: { tj: ["h-full", "height-full", "h-100", "full-height"], ru: ["h-full", "height-full", "h-100", "full-height"], en: ["h-full", "height-full", "h-100", "full-height"] },
      answer: 0,
      explanation: { tj: "h-full баландии элементро 100% мекунад.", ru: "h-full делает высоту элемента равной 100%.", en: "h-full sets the element height to 100%." }
    },
    {
      id: 20,
      question: { tj: "Кадом синф барои ҷойгиркунии элементҳо дар маркази Flexbox истифода мешавад?", ru: "Какой класс используется для расположения элементов по центру во Flexbox?", en: "Which class is used to position elements in the center of a Flexbox?" },
      options: { tj: ["justify-center", "items-center", "content-center", "center"], ru: ["justify-center", "items-center", "content-center", "center"], en: ["justify-center", "items-center", "content-center", "center"] },
      answer: 0,
      explanation: { tj: "justify-center элементҳоро дар меҳвари асосӣ марказонӣ мекунад.", ru: "justify-center центрирует элементы по главной оси.", en: "justify-center centers elements along the main axis." }
    },
    {
      id: 21,
      question: { tj: "Кадом синф барои марказонидани элементҳо дар меҳвари амудӣ истифода мешавад?", ru: "Какой класс используется для центрирования элементов по вертикальной оси?", en: "Which class is used to center elements along the vertical axis?" },
      options: { tj: ["items-center", "justify-center", "align-center", "vertical-center"], ru: ["items-center", "justify-center", "align-center", "vertical-center"], en: ["items-center", "justify-center", "align-center", "vertical-center"] },
      answer: 0,
      explanation: { tj: "items-center элементҳоро дар меҳвари амудӣ марказонӣ мекунад.", ru: "items-center центрирует элементы по вертикальной оси.", en: "items-center centers elements along the vertical axis." }
    },
    {
      id: 22,
      question: { tj: "Кадом синф барои фосилаи уфуқӣ байни элементҳои Flex истифода мешавад?", ru: "Какой класс используется для горизонтального отступа между элементами Flex?", en: "Which class is used for horizontal spacing between Flex items?" },
      options: { tj: ["space-x-4", "gap-x-4", "mx-4", "px-4"], ru: ["space-x-4", "gap-x-4", "mx-4", "px-4"], en: ["space-x-4", "gap-x-4", "mx-4", "px-4"] },
      answer: 0,
      explanation: { tj: "space-x-4 байни элементҳои ҳамсоя дар меҳвари уфуқӣ фосила мегузорад.", ru: "space-x-4 добавляет отступ между соседними элементами по горизонтальной оси.", en: "space-x-4 adds spacing between adjacent elements along the horizontal axis." }
    },
    {
      id: 23,
      question: { tj: "Кадом синф барои ҳолати focus истифода мешавад?", ru: "Какой класс используется для состояния focus?", en: "Which class is used for the focus state?" },
      options: { tj: ["focus:", "onfocus:", "f:", "active:"], ru: ["focus:", "onfocus:", "f:", "active:"], en: ["focus:", "onfocus:", "f:", "active:"] },
      answer: 0,
      explanation: { tj: "Префикси focus: синфро ҳангоми focus фаъол мекунад.", ru: "Префикс focus: активирует класс при получении фокуса (focus).", en: "The focus: prefix activates the class when the element receives focus." }
    },
    {
      id: 24,
      question: { tj: "Кадом синф барои ранги марз (border) истифода мешавад?", ru: "Какой класс используется для цвета границы (border)?", en: "Which class is used for the border color?" },
      options: { tj: ["border-gray-300", "border-color-gray", "b-gray-300", "border-gray"], ru: ["border-gray-300", "border-color-gray", "b-gray-300", "border-gray"], en: ["border-gray-300", "border-color-gray", "b-gray-300", "border-gray"] },
      answer: 0,
      explanation: { tj: "border-{color}-{shade} ранги марзро муайян мекунад.", ru: "border-{color}-{shade} определяет цвет границы.", en: "border-{color}-{shade} defines the border color." }
    },
    {
      id: 25,
      question: { tj: "Кадом синф барои ғафсии марз истифода мешавад?", ru: "Какой класс используется для толщины границы?", en: "Which class is used for the border thickness?" },
      options: { tj: ["border-2", "border-width-2", "b-2", "thickness-2"], ru: ["border-2", "border-width-2", "b-2", "thickness-2"], en: ["border-2", "border-width-2", "b-2", "thickness-2"] },
      answer: 0,
      explanation: { tj: "border-2 ғафсии марзро 2px мекунад.", ru: "border-2 устанавливает толщину границы 2px.", en: "border-2 sets the border thickness to 2px." }
    },
    {
      id: 26,
      question: { tj: "Кадом синф барои ҳолати dark mode истифода мешавад?", ru: "Какой класс используется для состояния dark mode?", en: "Which class is used for the dark mode state?" },
      options: { tj: ["dark:", "night:", "theme-dark:", "black:"], ru: ["dark:", "night:", "theme-dark:", "black:"], en: ["dark:", "night:", "theme-dark:", "black:"] },
      answer: 0,
      explanation: { tj: "Префикси dark: синфро танҳо дар ҳолати торик фаъол мекунад.", ru: "Префикс dark: активирует класс только в тёмном режиме.", en: "The dark: prefix activates the class only in dark mode." }
    },
    {
      id: 27,
      question: { tj: "Кадом синф барои маҳдуд кардани паҳно истифода мешавад?", ru: "Какой класс используется для ограничения ширины?", en: "Which class is used to limit the width?" },
      options: { tj: ["max-w-md", "width-max-md", "w-max-md", "limit-w-md"], ru: ["max-w-md", "width-max-md", "w-max-md", "limit-w-md"], en: ["max-w-md", "width-max-md", "w-max-md", "limit-w-md"] },
      answer: 0,
      explanation: { tj: "max-w-md паҳнои максималиро ба андозаи medium маҳдуд мекунад.", ru: "max-w-md ограничивает максимальную ширину до среднего (medium) размера.", en: "max-w-md limits the maximum width to the medium size." }
    },
    {
      id: 28,
      question: { tj: "Кадом синф барои ҷойгиркунии мутлақ (absolute) истифода мешавад?", ru: "Какой класс используется для абсолютного позиционирования (absolute)?", en: "Which class is used for absolute positioning?" },
      options: { tj: ["absolute", "position-absolute", "pos-abs", "abs"], ru: ["absolute", "position-absolute", "pos-abs", "abs"], en: ["absolute", "position-absolute", "pos-abs", "abs"] },
      answer: 0,
      explanation: { tj: "absolute элементро бо position: absolute ҷойгир мекунад.", ru: "absolute позиционирует элемент с помощью position: absolute.", en: "absolute positions the element using position: absolute." }
    },
    {
      id: 29,
      question: { tj: "Кадом синф барои z-index баланд истифода мешавад?", ru: "Какой класс используется для высокого z-index?", en: "Which class is used for a high z-index?" },
      options: { tj: ["z-50", "z-index-50", "layer-50", "depth-50"], ru: ["z-50", "z-index-50", "layer-50", "depth-50"], en: ["z-50", "z-index-50", "layer-50", "depth-50"] },
      answer: 0,
      explanation: { tj: "z-50 z-index-ро ба 50 мегузорад.", ru: "z-50 устанавливает z-index равным 50.", en: "z-50 sets the z-index to 50." }
    },
    {
      id: 30,
      question: { tj: "Кадом файл барои танзимоти фармоишии Tailwind истифода мешавад?", ru: "Какой файл используется для пользовательских настроек Tailwind?", en: "Which file is used for custom Tailwind configuration?" },
      options: { tj: ["tailwind.config.js", "config.css", "tailwind.js", "settings.json"], ru: ["tailwind.config.js", "config.css", "tailwind.js", "settings.json"], en: ["tailwind.config.js", "config.css", "tailwind.js", "settings.json"] },
      answer: 0,
      explanation: { tj: "tailwind.config.js файли асосии танзимоти фармоишии Tailwind аст.", ru: "tailwind.config.js — основной файл пользовательских настроек Tailwind.", en: "tailwind.config.js is the main custom configuration file of Tailwind." }
    },
    {
      id: 31,
      question: { tj: "Tailwind CSS чист?", ru: "Что такое Tailwind CSS?", en: "What is Tailwind CSS?" },
      options: {
        tj: ["JavaScript framework", "Utility-first CSS framework", "Базаи маълумот", "Забони барномасозӣ"],
        ru: ["JavaScript framework", "Utility-first CSS framework", "База данных", "Язык программирования"],
        en: ["JavaScript framework", "Utility-first CSS framework", "Database", "Programming language"]
      },
      answer: 1,
      explanation: { tj: "Tailwind CSS framework-и utility-first барои навиштани CSS мебошад.", ru: "Tailwind CSS — это utility-first framework для написания CSS.", en: "Tailwind CSS is a utility-first framework for writing CSS." }
    },
    {
      id: 32,
      question: { tj: "Кадом class ранги заминаро кабуд мекунад?", ru: "Какой class делает цвет фона синим?", en: "Which class makes the background color blue?" },
      options: { tj: ["text-blue-500", "bg-blue-500", "blue-background", "background-blue"], ru: ["text-blue-500", "bg-blue-500", "blue-background", "background-blue"], en: ["text-blue-500", "bg-blue-500", "blue-background", "background-blue"] },
      answer: 1,
      explanation: { tj: "Class-и bg-blue-500 ранги заминаро муайян мекунад.", ru: "Class bg-blue-500 определяет цвет фона.", en: "The bg-blue-500 class defines the background color." }
    },
    {
      id: 33,
      question: { tj: "Кадом class ранги матнро муайян мекунад?", ru: "Какой class определяет цвет текста?", en: "Which class defines the text color?" },
      options: { tj: ["bg-red-500", "font-red-500", "text-red-500", "color-red-500"], ru: ["bg-red-500", "font-red-500", "text-red-500", "color-red-500"], en: ["bg-red-500", "font-red-500", "text-red-500", "color-red-500"] },
      answer: 2,
      explanation: { tj: "Class-и text-red-500 ранги матнро сурх мекунад.", ru: "Class text-red-500 делает цвет текста красным.", en: "The text-red-500 class makes the text color red." }
    },
    {
      id: 34,
      question: { tj: "Кадом class padding-и миёна медиҳад?", ru: "Какой class задаёт средний padding?", en: "Which class gives medium padding?" },
      options: { tj: ["m-4", "p-4", "gap-4", "space-4"], ru: ["m-4", "p-4", "gap-4", "space-4"], en: ["m-4", "p-4", "gap-4", "space-4"] },
      answer: 1,
      explanation: { tj: "p-4 padding-и дохилиро муайян мекунад.", ru: "p-4 задаёт внутренний padding.", en: "p-4 defines the inner padding." }
    },
    {
      id: 35,
      question: { tj: "Кадом class margin медиҳад?", ru: "Какой class задаёт margin?", en: "Which class gives margin?" },
      options: { tj: ["p-4", "m-4", "border-4", "w-4"], ru: ["p-4", "m-4", "border-4", "w-4"], en: ["p-4", "m-4", "border-4", "w-4"] },
      answer: 1,
      explanation: { tj: "m-4 барои margin истифода мешавад.", ru: "m-4 используется для margin.", en: "m-4 is used for margin." }
    },
    {
      id: 36,
      question: { tj: "Кадом class display: flex-ро фаъол мекунад?", ru: "Какой class активирует display: flex?", en: "Which class activates display: flex?" },
      options: { tj: ["flex", "display-flex", "d-flex", "box-flex"], ru: ["flex", "display-flex", "d-flex", "box-flex"], en: ["flex", "display-flex", "d-flex", "box-flex"] },
      answer: 0,
      explanation: { tj: "Class-и flex display: flex-ро фаъол мекунад.", ru: "Class flex активирует display: flex.", en: "The flex class activates display: flex." }
    },
    {
      id: 37,
      question: { tj: "Кадом class матнро калон ва ғафс мекунад?", ru: "Какой class делает текст крупным и жирным?", en: "Which class makes text large and bold?" },
      options: { tj: ["text-small", "font-bold text-2xl", "bold-large", "text-big"], ru: ["text-small", "font-bold text-2xl", "bold-large", "text-big"], en: ["text-small", "font-bold text-2xl", "bold-large", "text-big"] },
      answer: 1,
      explanation: { tj: "font-bold ғафсии матн ва text-2xl андозаи онро муайян мекунад.", ru: "font-bold определяет жирность текста, а text-2xl — его размер.", en: "font-bold defines the boldness of the text and text-2xl defines its size." }
    },
    {
      id: 38,
      question: { tj: "Кадом class кунҷҳои гирдшуда месозад?", ru: "Какой class создаёт скруглённые углы?", en: "Which class creates rounded corners?" },
      options: { tj: ["rounded-xl", "corner-xl", "radius-xl", "round-xl"], ru: ["rounded-xl", "corner-xl", "radius-xl", "round-xl"], en: ["rounded-xl", "corner-xl", "radius-xl", "round-xl"] },
      answer: 0,
      explanation: { tj: "rounded-xl кунҷҳои элементро гирд мекунад.", ru: "rounded-xl скругляет углы элемента.", en: "rounded-xl rounds the corners of the element." }
    },
    {
      id: 39,
      question: { tj: "Кадом class элементро дар марказ ҷойгир мекунад?", ru: "Какой class размещает элемент по центру?", en: "Which class places an element in the center?" },
      options: { tj: ["center-all", "items-center justify-center", "middle", "place-middle"], ru: ["center-all", "items-center justify-center", "middle", "place-middle"], en: ["center-all", "items-center justify-center", "middle", "place-middle"] },
      answer: 1,
      explanation: { tj: "items-center ва justify-center элементро дар марказ ҷойгир мекунанд.", ru: "items-center и justify-center размещают элемент по центру.", en: "items-center and justify-center place the element in the center." }
    },
    {
      id: 40,
      question: { tj: "Кадом class барои responsive design истифода мешавад?", ru: "Какой class используется для responsive design?", en: "Which class is used for responsive design?" },
      options: { tj: ["md:", "responsive:", "screen:", "device:"], ru: ["md:", "responsive:", "screen:", "device:"], en: ["md:", "responsive:", "screen:", "device:"] },
      answer: 0,
      explanation: { tj: "Prefix-и md: class-ро аз андозаи миёнаи экран фаъол мекунад.", ru: "Префикс md: активирует class начиная со среднего размера экрана.", en: "The md: prefix activates the class from the medium screen size and up." }
    }
  ],
  "JavaScript": [
    {
      id: 1,
      question: { tj: "JavaScript чист?", ru: "Что такое JavaScript?", en: "What is JavaScript?" },
      options: {
        tj: ["Забони барномасозии серверӣ", "Забони барномасозии клиентӣ ва серверӣ", "Фақат CSS framework", "Базаи маълумот"],
        ru: ["Серверный язык программирования", "Клиентский и серверный язык программирования", "Только CSS framework", "База данных"],
        en: ["A server-side programming language", "A client-side and server-side programming language", "Only a CSS framework", "A database"]
      },
      answer: 1,
      explanation: { tj: "JavaScript забони барномасозии бисёрҳадафа аст, ки ҳам дар браузер (клиент) ва ҳам дар сервер (Node.js) истифода мешавад.", ru: "JavaScript — это универсальный язык программирования, который используется как в браузере (клиент), так и на сервере (Node.js).", en: "JavaScript is a versatile programming language used both in the browser (client) and on the server (Node.js)." }
    },
    {
      id: 2,
      question: { tj: "Кадом калима барои эълон кардани тағйирёбандаи доимӣ истифода мешавад?", ru: "Какое слово используется для объявления постоянной переменной?", en: "Which keyword is used to declare a constant variable?" },
      options: { tj: ["var", "let", "const", "static"], ru: ["var", "let", "const", "static"], en: ["var", "let", "const", "static"] },
      answer: 2,
      explanation: { tj: "const барои эълон кардани тағйирёбандае истифода мешавад, ки қиматашро дигар кардан мумкин нест.", ru: "const используется для объявления переменной, значение которой нельзя изменить.", en: "const is used to declare a variable whose value cannot be changed." }
    },
    {
      id: 3,
      question: { tj: "Натиҷаи typeof null чист?", ru: "Каков результат typeof null?", en: "What is the result of typeof null?" },
      options: { tj: ["null", "object", "undefined", "number"], ru: ["null", "object", "undefined", "number"], en: ["null", "object", "undefined", "number"] },
      answer: 1,
      explanation: { tj: "Дар JavaScript typeof null ба 'object' баробар аст (ин хатои таърихии забонист).", ru: "В JavaScript typeof null равно 'object' (это историческая ошибка языка).", en: "In JavaScript, typeof null equals 'object' (this is a historical mistake of the language)." }
    },
    {
      id: 4,
      question: { tj: "Кадом оператор барои муқоисаи қатъӣ (strict equality) истифода мешавад?", ru: "Какой оператор используется для строгого сравнения (strict equality)?", en: "Which operator is used for strict equality comparison?" },
      options: { tj: ["==", "===", "=", "!="], ru: ["==", "===", "=", "!="], en: ["==", "===", "=", "!="] },
      answer: 1,
      explanation: { tj: "=== намуд ва қиматро муқоиса мекунад, ҳол он ки == танҳо қиматро муқоиса мекунад.", ru: "=== сравнивает и тип, и значение, тогда как == сравнивает только значение.", en: "=== compares both type and value, whereas == compares only the value." }
    },
    {
      id: 5,
      question: { tj: "Функсияи стрелка (arrow function) чӣ тавр навишта мешавад?", ru: "Как записывается стрелочная функция (arrow function)?", en: "How is an arrow function written?" },
      options: { tj: ["function() {}", "() => {}", "func => {}", "=> function() {}"], ru: ["function() {}", "() => {}", "func => {}", "=> function() {}"], en: ["function() {}", "() => {}", "func => {}", "=> function() {}"] },
      answer: 1,
      explanation: { tj: "Arrow function бо синтаксиси () => {} навишта мешавад ва this-и худро надорад.", ru: "Arrow function записывается с синтаксисом () => {} и не имеет собственного this.", en: "An arrow function is written with the () => {} syntax and has no this of its own." }
    },
    {
      id: 6,
      question: { tj: "Кадом усул барои илова кардани элемент ба охири массив истифода мешавад?", ru: "Какой метод используется для добавления элемента в конец массива?", en: "Which method is used to add an element to the end of an array?" },
      options: { tj: ["push()", "pop()", "shift()", "unshift()"], ru: ["push()", "pop()", "shift()", "unshift()"], en: ["push()", "pop()", "shift()", "unshift()"] },
      answer: 0,
      explanation: { tj: "push() элементро ба охири массив илова мекунад.", ru: "push() добавляет элемент в конец массива.", en: "push() adds an element to the end of the array." }
    },
    {
      id: 7,
      question: { tj: "Кадом усул элементро аз охири массив хориҷ мекунад?", ru: "Какой метод удаляет элемент из конца массива?", en: "Which method removes an element from the end of an array?" },
      options: { tj: ["push()", "pop()", "shift()", "slice()"], ru: ["push()", "pop()", "shift()", "slice()"], en: ["push()", "pop()", "shift()", "slice()"] },
      answer: 1,
      explanation: { tj: "pop() охирин элементи массивро хориҷ ва бармегардонад.", ru: "pop() удаляет последний элемент массива и возвращает его.", en: "pop() removes the last element of the array and returns it." }
    },
    {
      id: 8,
      question: { tj: "Объекти JSON чӣ кор мекунад?", ru: "Что делает объект JSON?", en: "What does the JSON object do?" },
      options: {
        tj: ["Маълумотро ба форматҳои дуӣ табдил медиҳад", "Маълумотро байни JavaScript ва сатр мубодила мекунад", "Танҳо барои массивҳо истифода мешавад", "Барои эҷоди DOM истифода мешавад"],
        ru: ["Преобразует данные в двоичные форматы", "Преобразует данные между JavaScript и строкой", "Используется только для массивов", "Используется для создания DOM"],
        en: ["Converts data into binary formats", "Converts data between JavaScript and a string", "Is used only for arrays", "Is used to create the DOM"]
      },
      answer: 1,
      explanation: { tj: "JSON (JavaScript Object Notation) барои табдил додани объектҳо ба сатр (stringify) ва баръакс (parse) истифода мешавад.", ru: "JSON (JavaScript Object Notation) используется для преобразования объектов в строку (stringify) и обратно (parse).", en: "JSON (JavaScript Object Notation) is used to convert objects to a string (stringify) and back (parse)." }
    },
    {
      id: 9,
      question: { tj: "Кадом калима барои эълон кардани функсия истифода мешавад?", ru: "Какое слово используется для объявления функции?", en: "Which keyword is used to declare a function?" },
      options: { tj: ["func", "function", "def", "method"], ru: ["func", "function", "def", "method"], en: ["func", "function", "def", "method"] },
      answer: 1,
      explanation: { tj: "Дар JavaScript функсияҳо бо калимаи function эълон карда мешаванд.", ru: "В JavaScript функции объявляются с помощью слова function.", en: "In JavaScript, functions are declared with the function keyword." }
    },
    {
      id: 10,
      question: { tj: "Натиҷаи 2 + '2' чист?", ru: "Каков результат 2 + '2'?", en: "What is the result of 2 + '2'?" },
      options: { tj: ["4", "22", "NaN", "Error"], ru: ["4", "22", "NaN", "Error"], en: ["4", "22", "NaN", "Error"] },
      answer: 1,
      explanation: { tj: "Агар яке аз операндҳо сатр бошад, + амалӣ конкатенатсия (васлкунӣ) мекунад.", ru: "Если один из операндов является строкой, оператор + выполняет конкатенацию (склеивание).", en: "If one of the operands is a string, the + operator performs concatenation." }
    },
    {
      id: 11,
      question: { tj: "Кадом усул барои табдил додани массив ба сатр истифода мешавад?", ru: "Какой метод используется для преобразования массива в строку?", en: "Which method is used to convert an array into a string?" },
      options: { tj: ["join()", "split()", "concat()", "slice()"], ru: ["join()", "split()", "concat()", "slice()"], en: ["join()", "split()", "concat()", "slice()"] },
      answer: 0,
      explanation: { tj: "join() элементҳои массивро бо ҷудокунандаи додашуда ба сатр муттаҳид мекунад.", ru: "join() объединяет элементы массива в строку с заданным разделителем.", en: "join() combines the elements of an array into a string using the given separator." }
    },
    {
      id: 12,
      question: { tj: "Promise дар JavaScript барои чӣ истифода мешавад?", ru: "Для чего используется Promise в JavaScript?", en: "What is Promise used for in JavaScript?" },
      options: {
        tj: ["Барои эҷоди ҳалқаҳо", "Барои идоракунии амалҳои асинхронӣ", "Барои эълон кардани тағйирёбандаҳо", "Барои кор бо DOM"],
        ru: ["Для создания циклов", "Для управления асинхронными операциями", "Для объявления переменных", "Для работы с DOM"],
        en: ["To create loops", "To manage asynchronous operations", "To declare variables", "To work with the DOM"]
      },
      answer: 1,
      explanation: { tj: "Promise натиҷаи амалҳои асинхронӣ (муваффақ ё ноком)-ро ифода мекунад.", ru: "Promise представляет результат асинхронных операций (успешный или неудачный).", en: "A Promise represents the result of asynchronous operations (successful or failed)." }
    },
    {
      id: 13,
      question: { tj: "Кадом калима барои интизории Promise истифода мешавад?", ru: "Какое слово используется для ожидания Promise?", en: "Which keyword is used to wait for a Promise?" },
      options: { tj: ["wait", "await", "then", "async"], ru: ["wait", "await", "then", "async"], en: ["wait", "await", "then", "async"] },
      answer: 1,
      explanation: { tj: "await дар дохили функсияи async барои интизории ҳалли Promise истифода мешавад.", ru: "await используется внутри функции async для ожидания разрешения Promise.", en: "await is used inside an async function to wait for a Promise to resolve." }
    },
    {
      id: 14,
      question: { tj: "Кадом усул барои ҷустуҷӯи элемент бо ID истифода мешавад?", ru: "Какой метод используется для поиска элемента по ID?", en: "Which method is used to find an element by ID?" },
      options: { tj: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "document.getElementsByTagName()"], ru: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "document.getElementsByTagName()"], en: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "document.getElementsByTagName()"] },
      answer: 1,
      explanation: { tj: "document.getElementById() элементро бо ID-и додашуда бармегардонад.", ru: "document.getElementById() возвращает элемент с заданным ID.", en: "document.getElementById() returns the element with the given ID." }
    },
    {
      id: 15,
      question: { tj: "Кадом ҳодиса (event) ҳангоми клик кардан ба элемент ба вуқӯъ меояд?", ru: "Какое событие (event) происходит при клике на элемент?", en: "Which event occurs when an element is clicked?" },
      options: { tj: ["mouseover", "click", "keydown", "load"], ru: ["mouseover", "click", "keydown", "load"], en: ["mouseover", "click", "keydown", "load"] },
      answer: 1,
      explanation: { tj: "Ҳодисаи click ҳангоми пахш кардани тугмаи муш ба элемент ба вуқӯъ меояд.", ru: "Событие click происходит при нажатии кнопки мыши на элемент.", en: "The click event occurs when the mouse button is pressed on an element." }
    },
    {
      id: 16,
      question: { tj: "Кадом усул барои илова кардани ҳодиса ба элемент истифода мешавад?", ru: "Какой метод используется для добавления события к элементу?", en: "Which method is used to add an event to an element?" },
      options: { tj: ["addEvent()", "addEventListener()", "onEvent()", "attachEvent()"], ru: ["addEvent()", "addEventListener()", "onEvent()", "attachEvent()"], en: ["addEvent()", "addEventListener()", "onEvent()", "attachEvent()"] },
      answer: 1,
      explanation: { tj: "addEventListener() усули стандартии илова кардани ҳодисаҳо ба элементҳост.", ru: "addEventListener() — стандартный метод добавления событий к элементам.", en: "addEventListener() is the standard method for adding events to elements." }
    },
    {
      id: 17,
      question: { tj: "Натиҷаи Boolean(0) чист?", ru: "Каков результат Boolean(0)?", en: "What is the result of Boolean(0)?" },
      options: { tj: ["true", "false", "0", "undefined"], ru: ["true", "false", "0", "undefined"], en: ["true", "false", "0", "undefined"] },
      answer: 1,
      explanation: { tj: "0 яке аз қиматҳои falsy аст, бинобар ин Boolean(0) ба false баробар аст.", ru: "0 — одно из значений falsy, поэтому Boolean(0) равно false.", en: "0 is one of the falsy values, so Boolean(0) equals false." }
    },
    {
      id: 18,
      question: { tj: "Кадом усул барои эҷоди нусхаи сатҳии (shallow copy) объект истифода мешавад?", ru: "Какой метод используется для создания поверхностной копии (shallow copy) объекта?", en: "Which method is used to create a shallow copy of an object?" },
      options: { tj: ["Object.assign()", "Object.copy()", "Object.clone()", "Object.duplicate()"], ru: ["Object.assign()", "Object.copy()", "Object.clone()", "Object.duplicate()"], en: ["Object.assign()", "Object.copy()", "Object.clone()", "Object.duplicate()"] },
      answer: 0,
      explanation: { tj: "Object.assign() ё оператори spread (... ) барои эҷоди нусхаи сатҳӣ истифода мешавад.", ru: "Object.assign() или оператор spread (...) используется для создания поверхностной копии.", en: "Object.assign() or the spread operator (...) is used to create a shallow copy." }
    },
    {
      id: 19,
      question: { tj: "Кадом калима барои хориҷ шудан аз ҳалқа истифода мешавад?", ru: "Какое слово используется для выхода из цикла?", en: "Which keyword is used to exit a loop?" },
      options: { tj: ["exit", "break", "stop", "return"], ru: ["exit", "break", "stop", "return"], en: ["exit", "break", "stop", "return"] },
      answer: 1,
      explanation: { tj: "break ҳалқаро пурра қатъ мекунад.", ru: "break полностью прерывает цикл.", en: "break stops the loop completely." }
    },
    {
      id: 20,
      question: { tj: "Кадом калима барои гузаштан ба итератсияи навбатӣ истифода мешавад?", ru: "Какое слово используется для перехода к следующей итерации?", en: "Which keyword is used to move on to the next iteration?" },
      options: { tj: ["skip", "continue", "next", "pass"], ru: ["skip", "continue", "next", "pass"], en: ["skip", "continue", "next", "pass"] },
      answer: 1,
      explanation: { tj: "continue итератсияи ҷориро қатъ карда, ба итератсияи навбатӣ мегузарад.", ru: "continue прерывает текущую итерацию и переходит к следующей.", en: "continue stops the current iteration and moves on to the next one." }
    },
    {
      id: 21,
      question: { tj: "Кадом усул барои табдил додани сатр ба массив истифода мешавад?", ru: "Какой метод используется для преобразования строки в массив?", en: "Which method is used to convert a string into an array?" },
      options: { tj: ["join()", "split()", "slice()", "substring()"], ru: ["join()", "split()", "slice()", "substring()"], en: ["join()", "split()", "slice()", "substring()"] },
      answer: 1,
      explanation: { tj: "split() сатрро бо ҷудокунандаи додашуда ба массив тақсим мекунад.", ru: "split() разбивает строку на массив с помощью заданного разделителя.", en: "split() splits a string into an array using the given separator." }
    },
    {
      id: 22,
      question: { tj: "Кадом намуди маълумот дар JavaScript вуҷуд надорад?", ru: "Какого типа данных нет в JavaScript?", en: "Which data type does not exist in JavaScript?" },
      options: { tj: ["string", "number", "boolean", "character"], ru: ["string", "number", "boolean", "character"], en: ["string", "number", "boolean", "character"] },
      answer: 3,
      explanation: { tj: "Дар JavaScript намуди ҷудогонаи character вуҷуд надорад; ҳарфҳо низ string ҳисобида мешаванд.", ru: "В JavaScript нет отдельного типа character; символы тоже считаются string.", en: "JavaScript has no separate character type; single characters are also treated as strings." }
    },
    {
      id: 23,
      question: { tj: "Кадом усул барои санҷидани мавҷудияти хосият дар объект истифода мешавад?", ru: "Какой метод используется для проверки наличия свойства в объекте?", en: "Which method is used to check whether a property exists in an object?" },
      options: { tj: ["hasOwnProperty()", "hasProperty()", "contains()", "exists()"], ru: ["hasOwnProperty()", "hasProperty()", "contains()", "exists()"], en: ["hasOwnProperty()", "hasProperty()", "contains()", "exists()"] },
      answer: 0,
      explanation: { tj: "hasOwnProperty() месанҷад, ки оё объект хосияти додашударо дорад ё не.", ru: "hasOwnProperty() проверяет, есть ли у объекта заданное свойство.", en: "hasOwnProperty() checks whether the object has the given property." }
    },
    {
      id: 24,
      question: { tj: "Кадом калима барои эълон кардани функсияи асинхронӣ истифода мешавад?", ru: "Какое слово используется для объявления асинхронной функции?", en: "Which keyword is used to declare an asynchronous function?" },
      options: { tj: ["async", "await", "promise", "defer"], ru: ["async", "await", "promise", "defer"], en: ["async", "await", "promise", "defer"] },
      answer: 0,
      explanation: { tj: "async пеш аз function гузошта мешавад, то функсия Promise баргардонад.", ru: "async ставится перед function, чтобы функция возвращала Promise.", en: "async is placed before function so that the function returns a Promise." }
    },
    {
      id: 25,
      question: { tj: "Натиҷаи [] == false чист?", ru: "Каков результат [] == false?", en: "What is the result of [] == false?" },
      options: { tj: ["true", "false", "Error", "undefined"], ru: ["true", "false", "Error", "undefined"], en: ["true", "false", "Error", "undefined"] },
      answer: 0,
      explanation: { tj: "Бо == ҳарду тараф ба 0 табдил дода мешаванд, бинобар ин true мешавад.", ru: "При == обе стороны приводятся к 0, поэтому результат — true.", en: "With ==, both sides are converted to 0, so the result is true." }
    },
    {
      id: 26,
      question: { tj: "Кадом усул барои филтр кардани элементҳои массив истифода мешавад?", ru: "Какой метод используется для фильтрации элементов массива?", en: "Which method is used to filter the elements of an array?" },
      options: { tj: ["map()", "filter()", "reduce()", "forEach()"], ru: ["map()", "filter()", "reduce()", "forEach()"], en: ["map()", "filter()", "reduce()", "forEach()"] },
      answer: 1,
      explanation: { tj: "filter() массиви нави аз элементҳои шартро қонеъкунанда эҷод мекунад.", ru: "filter() создаёт новый массив из элементов, удовлетворяющих условию.", en: "filter() creates a new array from the elements that satisfy the condition." }
    },
    {
      id: 27,
      question: { tj: "Кадом усул барои табдил додани ҳар як элементи массив истифода мешавад?", ru: "Какой метод используется для преобразования каждого элемента массива?", en: "Which method is used to transform each element of an array?" },
      options: { tj: ["map()", "filter()", "find()", "some()"], ru: ["map()", "filter()", "find()", "some()"], en: ["map()", "filter()", "find()", "some()"] },
      answer: 0,
      explanation: { tj: "map() ба ҳар як элемент функсия татбиқ карда, массиви нав бармегардонад.", ru: "map() применяет функцию к каждому элементу и возвращает новый массив.", en: "map() applies a function to each element and returns a new array." }
    },
    {
      id: 28,
      question: { tj: "Кадом усул барои ҷамъ кардани ҳамаи элементҳои массив истифода мешавад?", ru: "Какой метод используется для суммирования всех элементов массива?", en: "Which method is used to sum up all the elements of an array?" },
      options: { tj: ["map()", "filter()", "reduce()", "forEach()"], ru: ["map()", "filter()", "reduce()", "forEach()"], en: ["map()", "filter()", "reduce()", "forEach()"] },
      answer: 2,
      explanation: { tj: "reduce() массивро ба як қимат (масалан ҷамъ) кам мекунад.", ru: "reduce() сводит массив к одному значению (например, к сумме).", en: "reduce() reduces an array to a single value (for example, a sum)." }
    },
    {
      id: 29,
      question: { tj: "Кадом калима барои эълон кардани синф (class) истифода мешавад?", ru: "Какое слово используется для объявления класса (class)?", en: "Which keyword is used to declare a class?" },
      options: { tj: ["class", "object", "struct", "type"], ru: ["class", "object", "struct", "type"], en: ["class", "object", "struct", "type"] },
      answer: 0,
      explanation: { tj: "Дар ES6 калимаи class барои эълон кардани синфҳо ҷорӣ шуд.", ru: "В ES6 для объявления классов было введено слово class.", en: "The class keyword for declaring classes was introduced in ES6." }
    },
    {
      id: 30,
      question: { tj: "Кадом усул барои санҷидани он ки оё ҳама элементҳо шартро қонеъ мекунанд истифода мешавад?", ru: "Какой метод используется для проверки того, удовлетворяют ли все элементы условию?", en: "Which method is used to check whether all elements satisfy a condition?" },
      options: { tj: ["some()", "every()", "find()", "includes()"], ru: ["some()", "every()", "find()", "includes()"], en: ["some()", "every()", "find()", "includes()"] },
      answer: 1,
      explanation: { tj: "every() true бармегардонад, агар ҳама элементҳо шартро қонеъ кунанд.", ru: "every() возвращает true, если все элементы удовлетворяют условию.", en: "every() returns true if all elements satisfy the condition." }
    },
    {
      id: 31,
      question: { tj: "Кадом калима барои сохтани тағйирёбанда истифода мешавад?", ru: "Какое слово используется для создания переменной?", en: "Which keyword is used to create a variable?" },
      options: { tj: ["style", "class", "let", "html"], ru: ["style", "class", "let", "html"], en: ["style", "class", "let", "html"] },
      answer: 2,
      explanation: { tj: "let барои эълон кардани тағйирёбанда истифода мешавад.", ru: "let используется для объявления переменной.", en: "let is used to declare a variable." }
    },
    {
      id: 32,
      question: { tj: "Кадом калима барои тағйирёбандаи тағйирнопазир истифода мешавад?", ru: "Какое слово используется для неизменяемой переменной?", en: "Which keyword is used for an immutable variable?" },
      options: { tj: ["var", "let", "const", "static"], ru: ["var", "let", "const", "static"], en: ["var", "let", "const", "static"] },
      answer: 2,
      explanation: { tj: "const барои эълон кардани тағйирёбандаи аз нав таъйиннашаванда истифода мешавад.", ru: "const используется для объявления переменной, которой нельзя присвоить значение заново.", en: "const is used to declare a variable that cannot be reassigned." }
    },
    {
      id: 33,
      question: { tj: "Кадом оператор барои муқоисаи қатъӣ истифода мешавад?", ru: "Какой оператор используется для строгого сравнения?", en: "Which operator is used for strict comparison?" },
      options: { tj: ["=", "==", "===", "!="], ru: ["=", "==", "===", "!="], en: ["=", "==", "===", "!="] },
      answer: 2,
      explanation: { tj: "Оператори === ҳам қимат ва ҳам типро муқоиса мекунад.", ru: "Оператор === сравнивает и значение, и тип.", en: "The === operator compares both the value and the type." }
    },
    {
      id: 34,
      question: { tj: "Кадом метод элементро аз рӯйхат интихоб мекунад?", ru: "Какой метод выбирает элемент из списка?", en: "Which method selects an element from the list?" },
      options: { tj: ["document.querySelector()", "document.getStyle()", "html.select()", "page.find()"], ru: ["document.querySelector()", "document.getStyle()", "html.select()", "page.find()"], en: ["document.querySelector()", "document.getStyle()", "html.select()", "page.find()"] },
      answer: 0,
      explanation: { tj: "querySelector аввалин элементро мувофиқи CSS selector интихоб мекунад.", ru: "querySelector выбирает первый элемент, соответствующий CSS selector.", en: "querySelector selects the first element that matches the CSS selector." }
    },
    {
      id: 35,
      question: { tj: "Кадом метод ба массив элемент илова мекунад?", ru: "Какой метод добавляет элемент в массив?", en: "Which method adds an element to an array?" },
      options: { tj: ["add()", "push()", "insert()", "appendArray()"], ru: ["add()", "push()", "insert()", "appendArray()"], en: ["add()", "push()", "insert()", "appendArray()"] },
      answer: 1,
      explanation: { tj: "Методи push элементро ба охири массив илова мекунад.", ru: "Метод push добавляет элемент в конец массива.", en: "The push method adds an element to the end of the array." }
    },
    {
      id: 36,
      question: { tj: "Кадом тип барои матн истифода мешавад?", ru: "Какой тип используется для текста?", en: "Which type is used for text?" },
      options: { tj: ["Number", "Boolean", "String", "Array"], ru: ["Number", "Boolean", "String", "Array"], en: ["Number", "Boolean", "String", "Array"] },
      answer: 2,
      explanation: { tj: "String барои нигоҳ доштани матн истифода мешавад.", ru: "String используется для хранения текста.", en: "String is used to store text." }
    },
    {
      id: 37,
      question: { tj: "Қимати true ба кадом тип тааллуқ дорад?", ru: "К какому типу относится значение true?", en: "Which type does the value true belong to?" },
      options: { tj: ["String", "Boolean", "Number", "Object"], ru: ["String", "Boolean", "Number", "Object"], en: ["String", "Boolean", "Number", "Object"] },
      answer: 1,
      explanation: { tj: "true ва false қиматҳои Boolean мебошанд.", ru: "true и false — это значения типа Boolean.", en: "true and false are Boolean values." }
    },
    {
      id: 38,
      question: { tj: "Кадом калима функсияро эълон мекунад?", ru: "Какое слово объявляет функцию?", en: "Which keyword declares a function?" },
      options: { tj: ["function", "method", "def", "func"], ru: ["function", "method", "def", "func"], en: ["function", "method", "def", "func"] },
      answer: 0,
      explanation: { tj: "Калимаи function барои сохтани функсия истифода мешавад.", ru: "Слово function используется для создания функции.", en: "The function keyword is used to create a function." }
    },
    {
      id: 39,
      question: { tj: "JavaScript барои чӣ истифода мешавад?", ru: "Для чего используется JavaScript?", en: "What is JavaScript used for?" },
      options: {
        tj: ["Барои интерактивии вебсайт", "Барои танҳо дизайн", "Барои сохтани тасвир", "Барои насби система"],
        ru: ["Для интерактивности веб-сайта", "Только для дизайна", "Для создания изображений", "Для установки системы"],
        en: ["For website interactivity", "Only for design", "For creating images", "For installing a system"]
      },
      answer: 0,
      explanation: { tj: "JavaScript мантиқ ва интерактивии вебсайтро таъмин мекунад.", ru: "JavaScript обеспечивает логику и интерактивность веб-сайта.", en: "JavaScript provides the logic and interactivity of a website." }
    },
    {
      id: 40,
      question: { tj: "Кадом оператор барои ҷамъ кардани ду адад истифода мешавад?", ru: "Какой оператор используется для сложения двух чисел?", en: "Which operator is used to add two numbers?" },
      options: { tj: ["+", "-", "*", "/"], ru: ["+", "-", "*", "/"], en: ["+", "-", "*", "/"] },
      answer: 0,
      explanation: { tj: "Оператори + барои ҷамъ истифода мешавад.", ru: "Оператор + используется для сложения.", en: "The + operator is used for addition." }
    }
  ],
  "React": [
    {
      id: 1,
      question: { tj: "React чист?", ru: "Что такое React?", en: "What is React?" },
      options: {
        tj: ["Китобхонаи (library) JavaScript барои сохтани интерфейси корбарӣ", "Забони барномасозӣ", "Базаи маълумот", "Фреймворки серверӣ"],
        ru: ["Библиотека (library) JavaScript для создания пользовательского интерфейса", "Язык программирования", "База данных", "Серверный фреймворк"],
        en: ["A JavaScript library for building user interfaces", "A programming language", "A database", "A server-side framework"]
      },
      answer: 0,
      explanation: { tj: "React китобхонаи JavaScript мебошад, ки аз ҷониби Meta барои сохтани UI таҳия шудааст.", ru: "React — это библиотека JavaScript, разработанная компанией Meta для создания UI.", en: "React is a JavaScript library developed by Meta for building UIs." }
    },
    {
      id: 2,
      question: { tj: "JSX дар React чист?", ru: "Что такое JSX в React?", en: "What is JSX in React?" },
      options: {
        tj: ["Тавсеаи синтаксиси JavaScript, ки ба HTML шабоҳат дорад", "Навъи нави базаи маълумот", "Файли сабкҳои CSS", "Плагини браузер"],
        ru: ["Расширение синтаксиса JavaScript, похожее на HTML", "Новый тип базы данных", "Файл стилей CSS", "Плагин браузера"],
        en: ["A JavaScript syntax extension that looks like HTML", "A new type of database", "A CSS style file", "A browser plugin"]
      },
      answer: 0,
      explanation: { tj: "JSX (JavaScript XML) имкон медиҳад, ки сохтори HTML-ро дар дохили коди JavaScript нависем.", ru: "JSX (JavaScript XML) позволяет писать структуру HTML внутри кода JavaScript.", en: "JSX (JavaScript XML) lets us write HTML-like structure inside JavaScript code." }
    },
    {
      id: 3,
      question: { tj: "Компонент дар React чист?", ru: "Что такое компонент в React?", en: "What is a component in React?" },
      options: {
        tj: ["Қисми ҷудогона ва дубора истифодашавандаи интерфейс", "Функсияи махсус барои базаи маълумот", "Файли танзимоти сервер", "Теги стандартии HTML"],
        ru: ["Отдельная и многократно используемая часть интерфейса", "Специальная функция для базы данных", "Файл настроек сервера", "Стандартный HTML-тег"],
        en: ["A separate, reusable part of the interface", "A special function for a database", "A server configuration file", "A standard HTML tag"]
      },
      answer: 0,
      explanation: { tj: "Компонентҳо блогҳои асосии сохтории React мебошанд, ки интерфейсро ба қисмҳои хурд ҷудо мекунанд.", ru: "Компоненты — основные строительные блоки React, которые разделяют интерфейс на небольшие части.", en: "Components are the main building blocks of React that split the interface into small parts." }
    },
    {
      id: 4,
      question: { tj: "Virtual DOM дар React чӣ кор мекунад?", ru: "Что делает Virtual DOM в React?", en: "What does the Virtual DOM do in React?" },
      options: {
        tj: ["Нусхаи сабуки DOM-и ҳақиқиро нигоҳ дошта, тағйиротҳоро зудтар андеша ва оптимизатсия мекунад", "Пайвасти интернетгаро тез мекунад", "Маълумотро дар сервер нигоҳ медорад", "Файлҳои CSS-ро фишурда месозад"],
        ru: ["Хранит лёгкую копию реального DOM, быстрее обрабатывая и оптимизируя изменения", "Ускоряет интернет-соединение", "Хранит данные на сервере", "Сжимает файлы CSS"],
        en: ["Keeps a lightweight copy of the real DOM, processing and optimizing changes faster", "Speeds up the internet connection", "Stores data on the server", "Compresses CSS files"]
      },
      answer: 0,
      explanation: { tj: "Virtual DOM ба React имкон медиҳад, ки танҳо қисмҳои тағйирёфтаи саҳифаро дар DOM-и ҳақиқӣ алоҳида нав кунад.", ru: "Virtual DOM позволяет React обновлять в реальном DOM только изменившиеся части страницы.", en: "The Virtual DOM allows React to update only the changed parts of the page in the real DOM." }
    },
    {
      id: 5,
      question: { tj: "Props дар React барои чӣ истифода мешаванд?", ru: "Для чего используются props в React?", en: "What are props used for in React?" },
      options: {
        tj: ["Барои интиқол додани маълумот аз компоненти падари ба компоненти фарзанд", "Барои нигоҳ доштани ҳолати дохилии компонент", "Барои пайваст кардани базаи маълумот", "Барои эҷоди пайвандҳои асинхронӣ"],
        ru: ["Для передачи данных от родительского компонента к дочернему", "Для хранения внутреннего состояния компонента", "Для подключения базы данных", "Для создания асинхронных соединений"],
        en: ["To pass data from a parent component to a child component", "To store the internal state of a component", "To connect to a database", "To create asynchronous connections"]
      },
      answer: 0,
      explanation: { tj: "Props (properties) барои гузаронидани маълумот байни компонентҳо истифода мешаванд ва танҳо барои хондан (read-only) мебошанд.", ru: "Props (properties) используются для передачи данных между компонентами и доступны только для чтения (read-only).", en: "Props (properties) are used to pass data between components and are read-only." }
    },
    {
      id: 6,
      question: { tj: "State дар React чист?", ru: "Что такое state в React?", en: "What is state in React?" },
      options: {
        tj: ["Объекти дохилӣ, ки ҳолат ва маълумотҳои тағйирёбандаи компонентиро нигоҳ медорад", "Параметри беруна, ки аз дигар компонент меояд", "Функсияи пайвастшавӣ ба сервер", "Номи китобхонаи беруна"],
        ru: ["Внутренний объект, хранящий состояние и изменяемые данные компонента", "Внешний параметр, приходящий из другого компонента", "Функция подключения к серверу", "Название внешней библиотеки"],
        en: ["An internal object that stores the state and changing data of a component", "An external parameter that comes from another component", "A function for connecting to a server", "The name of an external library"]
      },
      answer: 0,
      explanation: { tj: "State ҳолати дохилии компонентро идора мекунад ва ҳангоми тағйирёбии он компонент аз нав рендер мешавад.", ru: "State управляет внутренним состоянием компонента, и при его изменении компонент рендерится заново.", en: "State manages the internal state of a component, and the component re-renders when it changes." }
    },
    {
      id: 7,
      question: { tj: "Кадом Hook барои идоракунии state дар компонентҳои функсионалӣ истифода мешавад?", ru: "Какой Hook используется для управления state в функциональных компонентах?", en: "Which Hook is used to manage state in functional components?" },
      options: { tj: ["useState", "useEffect", "useContext", "useReducer"], ru: ["useState", "useEffect", "useContext", "useReducer"], en: ["useState", "useEffect", "useContext", "useReducer"] },
      answer: 0,
      explanation: { tj: "useState Hook ба мо имкон медиҳад, ки ба компонентҳои функсионалӣ state илова кунем.", ru: "Hook useState позволяет добавлять state в функциональные компоненты.", en: "The useState Hook lets us add state to functional components." }
    },
    {
      id: 8,
      question: { tj: "Кадом Hook барои иҷрои эффектҳои канорӣ (side effects) истифода мешавад?", ru: "Какой Hook используется для выполнения побочных эффектов (side effects)?", en: "Which Hook is used to perform side effects?" },
      options: { tj: ["useEffect", "useState", "useRef", "useMemo"], ru: ["useEffect", "useState", "useRef", "useMemo"], en: ["useEffect", "useState", "useRef", "useMemo"] },
      answer: 0,
      explanation: { tj: "useEffect барои кор бо API, зангҳои асинхронӣ ва дигар эффектҳои канорӣ истифода мешавад.", ru: "useEffect используется для работы с API, асинхронных вызовов и других побочных эффектов.", en: "useEffect is used for working with APIs, asynchronous calls and other side effects." }
    },
    {
      id: 9,
      question: { tj: "Синтаксиси дурусти useState кадом аст?", ru: "Какой синтаксис useState правильный?", en: "What is the correct syntax of useState?" },
      options: { tj: ["const [count, setCount] = useState(0);", "const count = useState(0);", "let count = React.state(0);", "const [count] = React.useCount(0);"], ru: ["const [count, setCount] = useState(0);", "const count = useState(0);", "let count = React.state(0);", "const [count] = React.useCount(0);"], en: ["const [count, setCount] = useState(0);", "const count = useState(0);", "let count = React.state(0);", "const [count] = React.useCount(0);"] },
      answer: 0,
      explanation: { tj: "useState массиверо бо ду элемент бармегардонад: қимати ҷорӣ ва функсия барои тағйир додани он.", ru: "useState возвращает массив из двух элементов: текущее значение и функцию для его изменения.", en: "useState returns an array with two elements: the current value and a function to change it." }
    },
    {
      id: 10,
      question: { tj: "Оё Props-ро дар дохили компоненти фарзанд тағйир додан мумкин аст?", ru: "Можно ли изменять Props внутри дочернего компонента?", en: "Can Props be changed inside a child component?" },
      options: {
        tj: ["Нут, Props танҳо барои хондан (read-only) мебошад", "Бале, бевосита тағйир додан мумкин аст", "Танҳо бо истифода аз var", "Танҳо дар компонентҳои классова"],
        ru: ["Нет, Props доступны только для чтения (read-only)", "Да, их можно изменять напрямую", "Только с помощью var", "Только в классовых компонентах"],
        en: ["No, Props are read-only", "Yes, they can be changed directly", "Only by using var", "Only in class components"]
      },
      answer: 0,
      explanation: { tj: "Props immutable (тағйирнапазир) мебошанд ва компонент набояд props-и худро тағйир диҳад.", ru: "Props неизменяемы (immutable), и компонент не должен изменять свои props.", en: "Props are immutable, and a component must not change its own props." }
    },
    {
      id: 11,
      question: { tj: "Дар React атрибути 'key' ҳангоми харитасозии (map) массивҳо барои чӣ лозим аст?", ru: "Для чего нужен атрибут 'key' в React при отображении (map) массивов?", en: "What is the 'key' attribute needed for in React when mapping arrays?" },
      options: {
        tj: ["Барои муайян кардани идентификатори беназири ҳар як элемент дар рӯйхат ва беҳтар кардани коркарди рендер", "Барои пайваст кардани CSS", "Барои табдил додани элемент ба сатр", "Барои эҷоди алоқаи гиперпайванд"],
        ru: ["Для определения уникального идентификатора каждого элемента в списке и улучшения обработки рендера", "Для подключения CSS", "Для преобразования элемента в строку", "Для создания гиперссылки"],
        en: ["To define a unique identifier for each element in the list and improve render performance", "To connect CSS", "To convert an element into a string", "To create a hyperlink"]
      },
      answer: 0,
      explanation: { tj: "Калиди 'key' ба React кумак мекунад, ки кадом элементҳо тағйир ёфтаанд, илова ё хориҷ шудаанд.", ru: "Атрибут 'key' помогает React определить, какие элементы изменились, были добавлены или удалены.", en: "The 'key' attribute helps React identify which elements have changed, been added or been removed." }
    },
    {
      id: 12,
      question: { tj: "Кадом фармон барои эҷоди лоиҳаи нави React бо Create React App истифода мешавад?", ru: "Какая команда используется для создания нового проекта React с помощью Create React App?", en: "Which command is used to create a new React project with Create React App?" },
      options: { tj: ["npx create-react-app my-app", "npm install react", "npm start react-app", "react new my-app"], ru: ["npx create-react-app my-app", "npm install react", "npm start react-app", "react new my-app"], en: ["npx create-react-app my-app", "npm install react", "npm start react-app", "react new my-app"] },
      answer: 0,
      explanation: { tj: "Фармони 'npx create-react-app my-app' шаблон ва сохтори пурраи лоиҳаи React-ро месозад.", ru: "Команда 'npx create-react-app my-app' создаёт шаблон и полную структуру проекта React.", en: "The 'npx create-react-app my-app' command creates a template and the full structure of a React project." }
    },
    {
      id: 13,
      question: { tj: "Fragment (<React.Fragment> ё <>...</>) дар React барои чӣ истифода мешавад?", ru: "Для чего используется Fragment (<React.Fragment> или <>...</>) в React?", en: "What is a Fragment (<React.Fragment> or <>...</>) used for in React?" },
      options: {
        tj: ["Барои гурӯҳбандии якчанд элементҳо бе илова кардани ноди изофӣ ба DOM", "Барои пайваст кардани базаи маълумот", "Барои ороиши сабкҳои CSS", "Барои фишурда кардани рамзи JavaScript"],
        ru: ["Для группировки нескольких элементов без добавления лишнего узла в DOM", "Для подключения базы данных", "Для оформления стилей CSS", "Для сжатия кода JavaScript"],
        en: ["To group several elements without adding an extra node to the DOM", "To connect a database", "To decorate CSS styles", "To compress JavaScript code"]
      },
      answer: 0,
      explanation: { tj: "Fragments имкон медиҳанд, ки якчанд элементро бе илова кардани <div>-и иловагӣ гурӯҳбандӣ кунед.", ru: "Fragments позволяют группировать несколько элементов без добавления дополнительного <div>.", en: "Fragments let you group several elements without adding an extra <div>." }
    },
    {
      id: 14,
      question: { tj: "Кадом Hook барои дастрасӣ ба ссилкаи бевоситаи элементи DOM истифода мешавад?", ru: "Какой Hook используется для прямого доступа к ссылке на элемент DOM?", en: "Which Hook is used to get a direct reference to a DOM element?" },
      options: { tj: ["useRef", "useMemo", "useCallback", "useContext"], ru: ["useRef", "useMemo", "useCallback", "useContext"], en: ["useRef", "useMemo", "useCallback", "useContext"] },
      answer: 0,
      explanation: { tj: "useRef объектеро бармегардонад, ки хосияти .current-и он ба элементи DOM пайваст мешавад.", ru: "useRef возвращает объект, свойство .current которого привязывается к элементу DOM.", en: "useRef returns an object whose .current property is attached to the DOM element." }
    },
    {
      id: 15,
      question: { tj: "Массиви вобастагӣ (dependency array) дар useEffect барои чӣ хизмат мекунад?", ru: "Для чего служит массив зависимостей (dependency array) в useEffect?", en: "What is the dependency array in useEffect used for?" },
      options: {
        tj: ["Муайян мекунад, ки Effect кай ва ҳангоми тағйири кадом тағйирёбандаҳо бояд дубора иҷро шавад", "Рӯйхати ҳамаи props-ро нигоҳ медорад", "Барои пайваст кардани файлҳои CSS", "Элементҳои DOM-ро нест мекунад"],
        ru: ["Определяет, когда и при изменении каких переменных Effect должен выполниться повторно", "Хранит список всех props", "Для подключения файлов CSS", "Удаляет элементы DOM"],
        en: ["Determines when and on changes of which variables the Effect should run again", "Stores the list of all props", "Used to connect CSS files", "Deletes DOM elements"]
      },
      answer: 0,
      explanation: { tj: "Агар массиви вобастагӣ холӣ [] бошад, useEffect танҳо як бор ҳангоми монтиронии (mount) компонент иҷро мешавад.", ru: "Если массив зависимостей пуст [], useEffect выполняется только один раз при монтировании (mount) компонента.", en: "If the dependency array is empty [], useEffect runs only once when the component mounts." }
    },
    {
      id: 16,
      question: { tj: "React Context API барои чӣ истифода мешавад?", ru: "Для чего используется React Context API?", en: "What is the React Context API used for?" },
      options: {
        tj: ["Барои гузаронидани маълумот ба дарахти компонентҳо бе зарурати интиқоли дастии props (Prop Drilling)", "Барои пайваст шудан ба базаи маълумоти SQL", "Барои эҷоди аниматсияҳо", "Барои фишурда кардани тасвирҳо"],
        ru: ["Для передачи данных по дереву компонентов без необходимости ручной передачи props (Prop Drilling)", "Для подключения к базе данных SQL", "Для создания анимаций", "Для сжатия изображений"],
        en: ["To pass data through the component tree without manually passing props (Prop Drilling)", "To connect to an SQL database", "To create animations", "To compress images"]
      },
      answer: 0,
      explanation: { tj: "Context имкон медиҳад, ки маълумотҳои глобалӣ (масалан, тема ё маълумоти корбар) ба ҳамаи компонентҳо дастрас бошанд.", ru: "Context позволяет сделать глобальные данные (например, тему или данные пользователя) доступными всем компонентам.", en: "Context makes global data (for example, a theme or user data) available to all components." }
    },
    {
      id: 17,
      question: { tj: "Кадом Hook барои истифода аз Context истифода мешавад?", ru: "Какой Hook используется для работы с Context?", en: "Which Hook is used to consume a Context?" },
      options: { tj: ["useContext", "useReducer", "useStore", "useState"], ru: ["useContext", "useReducer", "useStore", "useState"], en: ["useContext", "useReducer", "useStore", "useState"] },
      answer: 0,
      explanation: { tj: "useContext ба мо имкон медиҳад, ки қимати ҷории контекстро бихонем.", ru: "useContext позволяет прочитать текущее значение контекста.", en: "useContext lets us read the current value of the context." }
    },
    {
      id: 18,
      question: { tj: "Кадом метод дар компонентҳои классова барои рендер кардани HTML истифода мешавад?", ru: "Какой метод используется в классовых компонентах для рендера HTML?", en: "Which method is used in class components to render HTML?" },
      options: { tj: ["render()", "display()", "return()", "show()"], ru: ["render()", "display()", "return()", "show()"], en: ["render()", "display()", "return()", "show()"] },
      answer: 0,
      explanation: { tj: "Дар компонентҳои классова методи render() метавонад JSX-ро баргардонад.", ru: "В классовых компонентах метод render() может возвращать JSX.", en: "In class components, the render() method can return JSX." }
    },
    {
      id: 19,
      question: { tj: "Controlled Component дар React чист?", ru: "Что такое Controlled Component в React?", en: "What is a Controlled Component in React?" },
      options: {
        tj: ["Компоненте, ки қимати формаи он (input) тавассути State-и React идора карда мешавад", "Компоненте, ки танҳо сабкҳои CSS дорад", "Компоненте, ки дар сервер кор мекунад", "Компоненте, ки хосияти props надорад"],
        ru: ["Компонент, значение формы (input) которого управляется через State React", "Компонент, у которого есть только стили CSS", "Компонент, работающий на сервере", "Компонент, у которого нет props"],
        en: ["A component whose form value (input) is controlled through React State", "A component that only has CSS styles", "A component that runs on the server", "A component that has no props"]
      },
      answer: 0,
      explanation: { tj: "Дар controlled components, манбаи аслии ҳақиқат (source of truth) React state мебошад.", ru: "В controlled components источником истины (source of truth) является state React.", en: "In controlled components, the source of truth is React state." }
    },
    {
      id: 20,
      question: { tj: "StrictMode дар React барои чӣ истифода мешавад?", ru: "Для чего используется StrictMode в React?", en: "What is StrictMode used for in React?" },
      options: {
        tj: ["Барои дарёфти хатогиҳо ва огоҳиҳо дар давраи таҳия (development)", "Барои суръат бахшидан ба лоиҳа дар продакшн", "Барои бастани дастрасӣ ба саҳифа", "Барои рамзгузории код"],
        ru: ["Для обнаружения ошибок и предупреждений на этапе разработки (development)", "Для ускорения проекта в продакшене", "Для закрытия доступа к странице", "Для шифрования кода"],
        en: ["To detect errors and warnings during development", "To speed up the project in production", "To block access to a page", "To encrypt code"]
      },
      answer: 0,
      explanation: { tj: "React.StrictMode воситаест барои ошкор кардани мушкилоти эҳтимолӣ дар рамзи барнома.", ru: "React.StrictMode — это инструмент для выявления потенциальных проблем в коде приложения.", en: "React.StrictMode is a tool for detecting potential problems in the application code." }
    },
    {
      id: 21,
      question: { tj: "Кадом Hook барои кэшкунии (кэш кардани) натиҷаи ҳисобкуниҳои вазнин истифода мешавад?", ru: "Какой Hook используется для кэширования результата тяжёлых вычислений?", en: "Which Hook is used to cache the result of heavy computations?" },
      options: { tj: ["useMemo", "useCallback", "useRef", "useDeferredValue"], ru: ["useMemo", "useCallback", "useRef", "useDeferredValue"], en: ["useMemo", "useCallback", "useRef", "useDeferredValue"] },
      answer: 0,
      explanation: { tj: "useMemo натиҷаи ҳисобкуниро кэш мекунад, то он дар ҳар рендер аз нав ҳисоб карда нашавад.", ru: "useMemo кэширует результат вычисления, чтобы он не пересчитывался при каждом рендере.", en: "useMemo caches the result of a computation so it is not recalculated on every render." }
    },
    {
      id: 22,
      question: { tj: "Кадом Hook барои кэш кардани худи функсия (муайянкунии функсия) истифода мешавад?", ru: "Какой Hook используется для кэширования самой функции (определения функции)?", en: "Which Hook is used to cache the function itself (the function definition)?" },
      options: { tj: ["useCallback", "useMemo", "useEffect", "useImperativeHandle"], ru: ["useCallback", "useMemo", "useEffect", "useImperativeHandle"], en: ["useCallback", "useMemo", "useEffect", "useImperativeHandle"] },
      answer: 0,
      explanation: { tj: "useCallback экземпляри функсияро дар байни рендерҳо кэш мекунад.", ru: "useCallback кэширует экземпляр функции между рендерами.", en: "useCallback caches the function instance between renders." }
    },
    {
      id: 23,
      question: { tj: "Higher-Order Component (HOC) дар React чист?", ru: "Что такое Higher-Order Component (HOC) в React?", en: "What is a Higher-Order Component (HOC) in React?" },
      options: {
        tj: ["Функсияе, ки компонентро мегирад ва компоненти навро бармегардонад", "Hook-и махсус барои идоракунии роутҳо", "Элементи стандартии HTML", "Базаи маълумот барои React"],
        ru: ["Функция, которая принимает компонент и возвращает новый компонент", "Специальный Hook для управления роутами", "Стандартный элемент HTML", "База данных для React"],
        en: ["A function that takes a component and returns a new component", "A special Hook for managing routes", "A standard HTML element", "A database for React"]
      },
      answer: 0,
      explanation: { tj: "HOC паттернест барои дубора истифода бурдани мантиқи компонентҳо.", ru: "HOC — это паттерн для повторного использования логики компонентов.", en: "HOC is a pattern for reusing component logic." }
    },
    {
      id: 24,
      question: { tj: "Барои пайваст кардани роутинг (навигатсия байни саҳифаҳо) дар React кадом китобхона машҳур аст?", ru: "Какая библиотека популярна для подключения роутинга (навигации между страницами) в React?", en: "Which library is popular for adding routing (navigation between pages) in React?" },
      options: { tj: ["react-router-dom", "react-navigation", "react-path", "express"], ru: ["react-router-dom", "react-navigation", "react-path", "express"], en: ["react-router-dom", "react-navigation", "react-path", "express"] },
      answer: 0,
      explanation: { tj: "react-router-dom китобхонаи стандартии навигатсия барои React мебошад.", ru: "react-router-dom — стандартная библиотека навигации для React.", en: "react-router-dom is the standard navigation library for React." }
    },
    {
      id: 25,
      question: { tj: "Кадом Hook барои идоракунии мантиқи мураккаби state (монанд ба Redux) истифода мешавад?", ru: "Какой Hook используется для управления сложной логикой state (подобно Redux)?", en: "Which Hook is used to manage complex state logic (similar to Redux)?" },
      options: { tj: ["useReducer", "useState", "useContext", "useDeferredValue"], ru: ["useReducer", "useState", "useContext", "useDeferredValue"], en: ["useReducer", "useState", "useContext", "useDeferredValue"] },
      answer: 0,
      explanation: { tj: "useReducer алтернатива ба useState аст, ки барои идоракунии State-ҳои мураккаб мувофиқ аст.", ru: "useReducer — альтернатива useState, подходящая для управления сложным State.", en: "useReducer is an alternative to useState that is suited to managing complex State." }
    },
    {
      id: 26,
      question: { tj: "Lifting State Up дар React чист?", ru: "Что такое Lifting State Up в React?", en: "What is Lifting State Up in React?" },
      options: {
        tj: ["Гузаронидани state ба наздиктарин компоненти умумии падари (parent) барои мубодилаи маълумот", "Ба кӯчонидани маълумот ба сервер", "Ба нест кардани state аз компонент", "Ба табдил додани state ба props-и глобалӣ"],
        ru: ["Перенос state в ближайший общий родительский (parent) компонент для обмена данными", "Перенос данных на сервер", "Удаление state из компонента", "Преобразование state в глобальные props"],
        en: ["Moving state to the nearest common parent component in order to share data", "Moving data to the server", "Removing state from a component", "Converting state into global props"]
      },
      answer: 0,
      explanation: { tj: "Ҳангоми зарурати мубодилаи state байни якчанд компонентҳо, он ба компоненти падарии онҳо гузаронида мешавад.", ru: "Когда нужно обмениваться state между несколькими компонентами, его переносят в их родительский компонент.", en: "When state needs to be shared between several components, it is moved up to their parent component." }
    },
    {
      id: 27,
      question: { tj: "Чӣ тавр ҳодисаи кликро (click) дар React пайваст мекунанд?", ru: "Как в React подключается событие клика (click)?", en: "How is the click event attached in React?" },
      options: { tj: ["onClick={handleClick}", "onclick=\"handleClick()\"", "on-click={handleClick}", "click={handleClick}"], ru: ["onClick={handleClick}", "onclick=\"handleClick()\"", "on-click={handleClick}", "click={handleClick}"], en: ["onClick={handleClick}", "onclick=\"handleClick()\"", "on-click={handleClick}", "click={handleClick}"] },
      answer: 0,
      explanation: { tj: "Дар React номҳои ҳодисаҳо бо тарзи camelCase навишта мешаванд, масалан: onClick.", ru: "В React названия событий пишутся в стиле camelCase, например: onClick.", en: "In React, event names are written in camelCase, for example: onClick." }
    },
    {
      id: 28,
      question: { tj: "React.memo барои чӣ истифода мешавад?", ru: "Для чего используется React.memo?", en: "What is React.memo used for?" },
      options: {
        tj: ["Барои пешгирӣ аз рендери беҷои компоненти фарзанд, агар props-и он тағйир наёфта бошад", "Барои нигоҳ доштани маълумот дар LocalStorage", "Барои кэш кардани дархостҳои HTTP", "Барои сохтани роутҳои динамикӣ"],
        ru: ["Для предотвращения лишнего рендера дочернего компонента, если его props не изменились", "Для хранения данных в LocalStorage", "Для кэширования HTTP-запросов", "Для создания динамических роутов"],
        en: ["To prevent unnecessary re-rendering of a child component if its props have not changed", "To store data in LocalStorage", "To cache HTTP requests", "To create dynamic routes"]
      },
      answer: 0,
      explanation: { tj: "React.memo компоненти мемоизатсияшуда месозад, ки танҳо ҳангоми тағйири props рендер мешавад.", ru: "React.memo создаёт мемоизированный компонент, который рендерится только при изменении props.", en: "React.memo creates a memoized component that re-renders only when its props change." }
    },
    {
      id: 29,
      question: { tj: "Компоненти Uncontrolled дар React чист?", ru: "Что такое Uncontrolled-компонент в React?", en: "What is an Uncontrolled component in React?" },
      options: {
        tj: ["Компоненте, ки маълумоти он бевосита тавассути DOM (масалан бо useRef) идора мешавад", "Компоненте, ки хатогӣ дорад", "Компоненте, ки useState-ро истифода мебарад", "Компоненте, ки ҳеҷ гоҳ рендер намешавад"],
        ru: ["Компонент, данные которого управляются напрямую через DOM (например, с помощью useRef)", "Компонент, в котором есть ошибка", "Компонент, использующий useState", "Компонент, который никогда не рендерится"],
        en: ["A component whose data is controlled directly through the DOM (for example, with useRef)", "A component that has an error", "A component that uses useState", "A component that is never rendered"]
      },
      answer: 0,
      explanation: { tj: "Дар uncontrolled components, маълумоти элементҳоро худи DOM нигоҳ медорад.", ru: "В uncontrolled components данные элементов хранит сам DOM.", en: "In uncontrolled components, the DOM itself stores the element data." }
    },
    {
      id: 30,
      question: { tj: "Кадом хусусият дар React 18 барои боркунии тадриҷии компонентҳо (code splitting) бо Suspense истифода мешавад?", ru: "Какая возможность в React 18 используется для постепенной загрузки компонентов (code splitting) вместе с Suspense?", en: "Which feature in React 18 is used with Suspense for gradual loading of components (code splitting)?" },
      options: { tj: ["React.lazy()", "React.async()", "React.defer()", "React.import()"], ru: ["React.lazy()", "React.async()", "React.defer()", "React.import()"], en: ["React.lazy()", "React.async()", "React.defer()", "React.import()"] },
      answer: 0,
      explanation: { tj: "React.lazy() имкон медиҳад, ки компонентҳо ба таври динамикӣ (ҳангоми зарурат) бор карда шаванд.", ru: "React.lazy() позволяет загружать компоненты динамически (по мере необходимости).", en: "React.lazy() allows components to be loaded dynamically (when needed)." }
    },
    {
      id: 31,
      question: { tj: "React чист?", ru: "Что такое React?", en: "What is React?" },
      options: {
        tj: ["Забони барномасозӣ", "Китобхонаи JavaScript", "Базаи маълумот", "Системаи оператсионӣ"],
        ru: ["Язык программирования", "Библиотека JavaScript", "База данных", "Операционная система"],
        en: ["A programming language", "A JavaScript library", "A database", "An operating system"]
      },
      answer: 1,
      explanation: { tj: "React китобхонаи JavaScript барои сохтани интерфейсҳо мебошад.", ru: "React — это библиотека JavaScript для создания интерфейсов.", en: "React is a JavaScript library for building interfaces." }
    },
    {
      id: 32,
      question: { tj: "Компонент дар React чӣ аст?", ru: "Что такое компонент в React?", en: "What is a component in React?" },
      options: {
        tj: ["Қисми такроран истифодашавандаи интерфейс", "Файли CSS", "Базаи маълумот", "Функсияи сервер"],
        ru: ["Многократно используемая часть интерфейса", "Файл CSS", "База данных", "Серверная функция"],
        en: ["A reusable part of the interface", "A CSS file", "A database", "A server function"]
      },
      answer: 0,
      explanation: { tj: "Компонент қисми мустақил ва такроран истифодашавандаи интерфейс мебошад.", ru: "Компонент — это самостоятельная и многократно используемая часть интерфейса.", en: "A component is an independent and reusable part of the interface." }
    },
    {
      id: 33,
      question: { tj: "Кадом hook барои state истифода мешавад?", ru: "Какой hook используется для state?", en: "Which hook is used for state?" },
      options: { tj: ["useEffect", "useState", "useRouter", "useStyle"], ru: ["useEffect", "useState", "useRouter", "useStyle"], en: ["useEffect", "useState", "useRouter", "useStyle"] },
      answer: 1,
      explanation: { tj: "useState барои нигоҳдорӣ ва тағйир додани state истифода мешавад.", ru: "useState используется для хранения и изменения state.", en: "useState is used to store and change state." }
    },
    {
      id: 34,
      question: { tj: "Кадом hook барои иҷрои effect истифода мешавад?", ru: "Какой hook используется для выполнения effect?", en: "Which hook is used to run an effect?" },
      options: { tj: ["useEffect", "useState", "useData", "useAction"], ru: ["useEffect", "useState", "useData", "useAction"], en: ["useEffect", "useState", "useData", "useAction"] },
      answer: 0,
      explanation: { tj: "useEffect барои side effect-ҳо истифода мешавад.", ru: "useEffect используется для side effect.", en: "useEffect is used for side effects." }
    },
    {
      id: 35,
      question: { tj: "JSX чист?", ru: "Что такое JSX?", en: "What is JSX?" },
      options: {
        tj: ["Синтаксиси монанд ба HTML дар JavaScript", "Файли JSON", "Забони базаи маълумот", "CSS framework"],
        ru: ["HTML-подобный синтаксис в JavaScript", "Файл JSON", "Язык базы данных", "CSS framework"],
        en: ["An HTML-like syntax in JavaScript", "A JSON file", "A database language", "A CSS framework"]
      },
      answer: 0,
      explanation: { tj: "JSX имкон медиҳад, ки markup дар дохили JavaScript навишта шавад.", ru: "JSX позволяет писать markup внутри JavaScript.", en: "JSX allows markup to be written inside JavaScript." }
    },
    {
      id: 36,
      question: { tj: "Props барои чӣ истифода мешаванд?", ru: "Для чего используются props?", en: "What are props used for?" },
      options: {
        tj: ["Барои фиристодани маълумот ба компонент", "Барои сохтани базаи маълумот", "Барои насби React", "Барои тағйири CSS-и браузер"],
        ru: ["Для передачи данных в компонент", "Для создания базы данных", "Для установки React", "Для изменения CSS браузера"],
        en: ["To send data to a component", "To create a database", "To install React", "To change the browser's CSS"]
      },
      answer: 0,
      explanation: { tj: "Props маълумотро аз компоненти волидайн ба компоненти фарзанд мефиристанд.", ru: "Props передают данные от родительского компонента к дочернему.", en: "Props send data from the parent component to the child component." }
    },
    {
      id: 37,
      question: { tj: "State чист?", ru: "Что такое state?", en: "What is state?" },
      options: {
        tj: ["Маълумоти дохилии тағйирёбандаи компонент", "Файли HTML", "Номи сервер", "Системаи CSS"],
        ru: ["Внутренние изменяемые данные компонента", "Файл HTML", "Название сервера", "Система CSS"],
        en: ["The internal, changeable data of a component", "An HTML file", "The name of a server", "A CSS system"]
      },
      answer: 0,
      explanation: { tj: "State маълумоти дохилии компонент аст, ки метавонад тағйир ёбад.", ru: "State — это внутренние данные компонента, которые могут изменяться.", en: "State is the internal data of a component that can change." }
    },
    {
      id: 38,
      question: { tj: "Барои рӯйхати React кадом prop муҳим аст?", ru: "Какой prop важен для списка в React?", en: "Which prop is important for a list in React?" },
      options: { tj: ["id", "key", "name", "list"], ru: ["id", "key", "name", "list"], en: ["id", "key", "name", "list"] },
      answer: 1,
      explanation: { tj: "key ба React барои муайян кардани элементҳои рӯйхат кӯмак мекунад.", ru: "key помогает React определять элементы списка.", en: "key helps React identify the elements of a list." }
    },
    {
      id: 39,
      question: { tj: "Кадом command лоиҳаи React бо Vite месозад?", ru: "Какая command создаёт проект React с помощью Vite?", en: "Which command creates a React project with Vite?" },
      options: { tj: ["npm create vite@latest", "npm install react-page", "react new project", "vite start react"], ru: ["npm create vite@latest", "npm install react-page", "react new project", "vite start react"], en: ["npm create vite@latest", "npm install react-page", "react new project", "vite start react"] },
      answer: 0,
      explanation: { tj: "npm create vite@latest барои сохтани лоиҳаи нав бо Vite истифода мешавад.", ru: "npm create vite@latest используется для создания нового проекта с Vite.", en: "npm create vite@latest is used to create a new project with Vite." }
    },
    {
      id: 40,
      question: { tj: "React Router барои чӣ истифода мешавад?", ru: "Для чего используется React Router?", en: "What is React Router used for?" },
      options: {
        tj: ["Барои идора кардани саҳифаҳо ва роҳҳо", "Барои дизайн", "Барои базаи маълумот", "Барои сохтани тасвир"],
        ru: ["Для управления страницами и маршрутами", "Для дизайна", "Для базы данных", "Для создания изображений"],
        en: ["To manage pages and routes", "For design", "For a database", "For creating images"]
      },
      answer: 0,
      explanation: { tj: "React Router навигатсия ва route-ҳои барномаи React-ро идора мекунад.", ru: "React Router управляет навигацией и route приложения React.", en: "React Router manages the navigation and routes of a React application." }
    }
  ]
};

export default tests;