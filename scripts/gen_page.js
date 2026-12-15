function normalize_page(page) {
    let noheaders = page.replace(`<hr>
</body>
</html>`, "").replaceAll("/<", "<").replaceAll(`/">`, `" id="author">`).replace(/href="[^"]*"/g, 'href=""')
    let marker_id = noheaders.indexOf("<ul>")
    return noheaders.substring(marker_id);
};

(
    function () {
        const AUTHORS_ID_PREFIX = 'get_authors';
        const AUTHOR_ID_PREFIX = 'author';
        const BOOKS_ID_PREFIX = 'load_txt';

        authors_element = document.getElementsByClassName("writer")[0];

        document.addEventListener('click', async function (e) {
            const a = e.target.closest('a');
            if (!a) return;

            if (!a.id) return;


            if (a.id.startsWith(AUTHORS_ID_PREFIX)) {
                console.log("load authors")
                e.preventDefault();

                const response = await fetch("./writers");
                const authors = await response.text();   

                authors_element.innerHTML = normalize_page(authors);

            } else if (a.id.startsWith(AUTHOR_ID_PREFIX)) {
                console.log("author")
                e.preventDefault();
                author = a.innerHTML;

                let author_url = "./writers/"+author

                const response = await fetch(author_url);
                let books = await response.text();
                books = normalize_page(books).replace("<ul>", "").replace("</ul>", "").replaceAll("li", "p").replaceAll(`<a href=""`, `<a href="*" id="load_txt"`).replaceAll(".txt", "")
                authors_element.innerHTML = `<div class="text_block"><h2>`+author+`</h2><button><a href="archive/`+author+`.zip">Скачать все книги автора</a></button>`+books+`</div><img class="photo" src="./style/Images/`+author+`.jpg" alt="Фотография писателя" width=250 heigth=315>`;
                
            } else if (a.id.startsWith(BOOKS_ID_PREFIX)) { 
                e.preventDefault();
                console.log("тут начинается пиздец")
                const linkText = (a.textContent || a.innerText || '').trim();
                if (!linkText) return;
                const fileName = encodeURIComponent(linkText) + '.txt';
                const url = "/writers/"+author+"/"+fileName;
                console.log(url);


                  console.log("Получение текста книги");
                  const res = await fetch(url, { cache: 'no-cache' });
                  console.log(res)
                  if (res.ok == false) { 
                    const content = "Такая книга не найдена, или произошла другая ошибка внутри сайта"
                  }
                  else {
                    const content = await res.text();
                    console.log("res.ok")
                    console.log(content)

                      const lines = content.replace(/\r/g, '<>').split('\n');
                      const h2Text = (lines[0] || '').trim();
                      const h1Text = (lines[1] || '').trim();

                      const rest = lines.slice(2).join('\n');

                      const paragraphs = rest
                        ? rest.split(/\n/).map(p => p.trim()).filter(p => p.length > 0)
                        : [];

                      console.log("Открытие нового окна");
                      const w = window.open('', '_blank');
                      const doc = w.document;

                      console.log("Инициация нового документа");
                      doc.open();
                      doc.write(`<!DOCTYPE html><html><head><meta charset="utf-8"/><title>` +
                        (h1Text || linkText) +
                        `</title><link rel="stylesheet" href="./style/style.css" /></head><style>
                body {
                    display: flex;
                    justify-content: center;
                }
                        </style><body><header class="header">
                        <header class="header">
        <div class="header__mobile">
            <div class="header__mobile-top">
                <h1 class="header__logo">Библиотека имени Гоголя</h1>
            </div>

            <div class="header__bottom_mobile">
                <div class="header__select">
                    <div class="header__select-header">
                        <span class="header__select-current"><a href="./index.html">Главная</a></span>
                    </div>
                </div>
                <div class="header__select">
                    <div class="header__select-header">
                        <span class="header__select-current"><a href="./library.html">Каталог</a></span>
                    </div>
                </div>
                <div class="header__select">
                    <div class="header__select-header">
                        <span class="header__select-current"><a href="./archive/Полный архив.zip">Скачать всю библиотеку</a></span>
                    </div>
                </div>
                <div class="header__select">
                    <div class="header__select-header">
                        <span class="header__select-current"><a href="./rights.html">Для правообладателей</a></span>
                    </div>
                </div>
                <div class="header__select">
                    <div class="header__select-header">
                        <span class="header__select-current"><a href="./diary.html">Книжный червь</a></span>
                    </div>
                </div>            
            </div>
        </div>

        <div class="header__top">
            <div class="header__burger">
                <span class="header__burger-menu"></span>
            </div>
            <h1 class="header__logo">Библиотека имени Гоголя</h1>
        </div>

        <div class="header__bottom">
            <div class="header__select">
                <div class="header__select-header">
                    <span class="header__select-current"><a href="./index.html">Главная</a></span>
                </div>
            </div>
            <div class="header__select">
                <div class="header__select-header">
                    <span class="header__select-current"><a href="./library.html">Каталог</a></span>
                </div>
            </div>
            <div class="header__select">
                <div class="header__select-header">
                    <span class="header__select-current"><a href="./archive/Полный архив.zip">Скачать всю библиотеку</a></span>
                </div>
            </div>
            <div class="header__select">
                <div class="header__select-header">
                    <span class="header__select-current"><a href="./rights.html">Для правообладателей</a></span>
                </div>
            </div>
            <div class="header__select">
                <div class="header__select-header">
                    <span class="header__select-current"><a href="./diary.html">Книжный червь</a></span>
                </div>
            </div>  
        </div>
                    </header>

                    <button><a href="`+url+`" download>Скачать книгу</a></button></body></html>`);
                      doc.close();

                      const body = doc.body;

                      const container = doc.createElement('div');
                      container.id = "book_text";
                      doc.body.append(container);
                      if (h2Text) {
                        const el2 = doc.createElement('h2');
                        el2.class = "book_header2"
                        el2.textContent = h2Text;
                        container.appendChild(el2);
                      }
                      if (h1Text) {
                        const el1 = doc.createElement('h1');
                        el1.textContent = h1Text;
                        container.appendChild(el1);
                      }
                      paragraphs.forEach(p => {
                        const pEl = doc.createElement('p');
                        pEl.textContent = p;
                        container.appendChild(pEl);
                      });
                  }
            }else {
                return;
            };
        });
    }
)();

(
    function () {
        let books_element = document.getElementsByClassName("books")
        let cookie_accept_button = document.getElementsByClassName("cookie_accept")
        let cookie_decline_button = document.getElementsByClassName("cookie_decline")
    }
)();