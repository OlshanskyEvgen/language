$(document).ready(function() {

    let gameStarted = false; // отслеживаем старт
    let correct = 0;
    let incorrect = 0;
    let progres = 0;
    let randomIndex = 0;
    let words = [];

    const $btn = $("#submit"); // кнопка
    const $input = $("input[type='text']");
    const $card = $(".card");
    const $progres = $("#progres");
    const $correctNum = $("#tueNumber");
    const $incorrectNum = $("#falseNumber");

    $btn.click(function() {

        // Если игра ещё не началась → старт
        if (!gameStarted) {
            startGame();
            gameStarted = true;
            $btn.text("Відповісти"); // меняем текст кнопки
        } else {
            // Игра уже идет → проверяем ответ
            checkAnswer();
        }

    });

    function startGame() {
        correct = 0;
        incorrect = 0;
        progres = 0;
        randomIndex = 0;

        $correctNum.text(correct);
        $incorrectNum.text(incorrect);
        $progres.text("0/10");

        let level = $("#selectLevel").val();
        if (!level) {
            alert("Будь ласка, виберіть рівень!");
            gameStarted = false;
            return;
        }

        // Выбор слов по уровню
        switch (level) {
            case "easy":
                words = [
                    ["cat", "dog", "house", "car", "tree", "book", "sun", "water", "school", "friend"],
                    ["кіт", "собака", "будинок", "автомобіль", "дерево", "книга", "сонце", "вода", "школа", "друг"]
                ];
                break;
            case "medium":
                words = [
                    ["computer", "bicycle", "mountain", "river", "window", "garden", "teacher", "family", "city", "country"],
                    ["комп'ютер", "велосипед", "гора", "річка", "вікно", "сад", "вчитель", "сім'я", "місто", "країна"]
                ];
                break;
            case "hard":
                words = [
                    ["philosophy", "architecture", "environment", "psychology", "technology", "literature", "government", "economics", "education", "communication"],
                    ["філософія", "архітектура", "навколишнє середовище", "психологія", "технологія", "література", "уряд", "економіка", "освіта", "комунікація"]
                ];
                break;
            default:
                alert("Невідомий рівень!");
                gameStarted = false;
                return;
        }

        ShowWord();
    }

    function checkAnswer() {
        let input = $input.val().trim();
        if (input === "") return;

        if (input === words[1][randomIndex]) {
            correct++;
            corectAnim();
            $correctNum.text(correct);
        } else {
            incorrect++;
            incorectAnim();
            $incorrectNum.text(incorrect);
        }

        deletWord();
        ShowWord();
    }

    function ShowWord() {
        if (words[0].length <= 0) {
            alert(
                "Гра закінчена!\nПравильні відповіді: " + correct +
                "\nНеправильні відповіді: " + incorrect
            );
            // Сброс игры
            $card.text("");
            $input.val("");
            $progres.text("0/10");
            gameStarted = false;
            $btn.text("Старт"); // возвращаем текст кнопки
            return;
        }

        progres++;
        $progres.text(progres + "/10");

        randomIndex = Math.floor(Math.random() * words[0].length);
        $card.text(words[0][randomIndex]);
        $input.val("");
    }

    function deletWord() {
        words[0].splice(randomIndex, 1);
        words[1].splice(randomIndex, 1);
    }

    function corectAnim() {
        $card.css("background-color", "green");
        setTimeout(() => {
            $card.css("background-color", "rgb(209, 209, 209)");
        }, 500);
    }

    function incorectAnim() {
        $card.css("background-color", "red");
        setTimeout(() => {
            $card.css("background-color", "rgb(209, 209, 209)");
        }, 500);
    }

});
