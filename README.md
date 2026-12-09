# Подача

Контрольная работа № 2. Волейбольный путеводитель из шести страниц на HTML, CSS и JavaScript.

## Локальный запуск

Из папки с этим файлом запустите HTTP-сервер. Он нужен для загрузки JSON.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Откройте [локальную версию](http://127.0.0.1:8000/).

## Файлы проекта

- `docs/data/exercises.json` — восемь упражнений для страницы «Тренировки».
- `docs/data/profile.json` — сведения об авторе, программе, руководителе и менеджере.
- `docs/kr-1/` — копия первой контрольной с вымышленными данными в макете для задания по DOM.
- `docs/request.html` — форма с учебными значениями по умолчанию. [HTTPBingo](https://httpbingo.org/) возвращает поля POST-запроса, чтобы можно было проверить отправку.

Правила сверены с [FIVB](https://www.fivb.com/volleyball/the-game/official-volleyball-rules/). Сведения о программе и портреты сотрудников взяты со [страниц ВШЭ](https://www.hse.ru/ba/dat/musthave).

## GitHub Pages

Сайт публикуется из папки `/docs` ветки `main`. [Версия для сдачи](https://fre4z.github.io/podacha-volleyball-kr2/).
