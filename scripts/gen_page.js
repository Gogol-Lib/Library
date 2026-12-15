function create_book_block(name, author, date, grade) {
    let books_element = document.getElementsByClassName("books");

    let book = document.createElement("div");
    book.className = "book"

    let book_name = document.createElement("h2");
    let book_author = document.createElement("h4");
    let read_date = document.createElement("h4");
    let grade_text = document.createElement("h3");

    book_name.className = "book_name";
    book_author.className = "book_author";
    read_date.className = "book_author";
    grade_text.className = "grade";

    book_name.textContent = name;
    book_author.textContent = author;
    read_date.textContent = date;
    grade_text.textContent = grade;

    book.append(book_name);
    book.append(book_author);
    book.append(read_date);
    book.append(grade_text);

    document.querySelector(".books").append(book);
    return 0;
}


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
                e.preventDefault();

                const response = await fetch("./writers/writers_list.txt"); 
                authors_element.innerHTML = "";
                let authors = await response.text();   
                authors = authors.split(/\r\n|\r|\n/);
                for (author in authors) {
                    auth = authors[author]
                    console.log(auth);
                    if (auth != "" && auth != "writers_list.txt") {
                        let author_p = document.createElement("p")
                        author_p.innerHTML += '<a id="author" href="">'+auth+"</a>";
                        authors_element.append(author_p);
                    }
                }

            } else if (a.id.startsWith(AUTHOR_ID_PREFIX)) {
                e.preventDefault();
                author = a.innerHTML;

                let author_url = "./writers/"+author+"/list.txt";

                const response = await fetch(author_url);
                let books = await response.text();
                books = books.split(/\r\n|\r|\n/);
                console.log(books)
                authors_element.innerHTML = "";

                for (book in books) {
                    book_id = books[book]
                    console.log(book_id);
                    if (book_id != "" && book_id != "list.txt") {
                        let book_p = document.createElement("p")
                        book_p.innerHTML += '<a id="load_txt" href="">'+book_id.replace(".txt", "")+"</a>";
                        authors_element.append(book_p);
                    }
                }
                // // books = normalize_page(books).replace("<ul>", "").replace("</ul>", "").replaceAll("li", "p").replaceAll(`<a href=""`, `<a href="*" id="load_txt"`).replaceAll(".txt", "")
                // authors_element.innerHTML = `<div class="text_block"><h2>`+author+`</h2><button><a href="archive/`+author+`.zip">Скачать все книги автора</a></button>`+books+`</div><img class="photo" src="./style/Images/`+author+`.jpg" alt="Фотография писателя" width=250 heigth=315>`;
                
            } else if (a.id.startsWith(BOOKS_ID_PREFIX)) { 
                e.preventDefault();
                const linkText = (a.textContent || a.innerText || '').trim();
                if (!linkText) return;
                const fileName = encodeURIComponent(linkText) + '.txt';
                const url = "/writers/"+author+"/"+fileName;
                console.log(url);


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

                      const w = window.open('', '_blank');
                      const doc = w.document;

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
                        el2.className = "book_header2"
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

function draw_books_list() {
    create_book_block("Великий Гэтсби", "Френсис Скотт Фицджеральд", "10/10", "13.12.2026")  ;
    create_book_block("451 градус по Фаренгейту", "Рэй Бредбери", "11/10", "13.12.2026")   ;
    create_book_block("Мартин Иден", "Джек Лондон", "9/10", "13.12.2026") ;
}

(
    function () {
        try {
            let ask_cookie_element = document.getElementsByClassName("ask_cookie")[0]
            let cookie_accept_button = document.getElementsByClassName("cookie_accept")[0]
            let cookie_decline_button = document.getElementsByClassName("cookie_decline")[0]

            cookie_accept_button.addEventListener("click", function () {
                ask_cookie_element.innerHTML = "<style>.ask_cookie {display: none;}</style>";
                const allow_cookie = true;
                draw_books_list();
            })

            cookie_decline_button.addEventListener("click", function () {
                ask_cookie_element.innerHTML = "<style>.ask_cookie {display: none;}</style>";
                const allow_cookie = false;
            })
        }
        catch {
            console.log("NoCookies!")
        }


    }
)();

