functifunction listen() {
    // Получаем элементы DOM
    const inputArea = document.getElementById('input-area');
    const outputArea = document.getElementById('output-area');

    // Создаём объект распознавания речи
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'ru-RU'; // Русский язык

    // Запускаем распознавание
    recognition.start();

    // Обработчик результата распознавания
    recognition.onresult = function(event) {
        const transcript = event.results.transcript;
        inputArea.innerHTML = transcript;

        // Обрабатываем команды
        switch (transcript.toLowerCase()) {
            case 'привет':
                outputArea.innerHTML = 'Здравствуйте! Чем могу помочь?';
                break;
            case 'как дела':
                outputArea.innerHTML = 'У меня всё хорошо, спасибо! А у вас?';
                break;
            case 'время':
                const date = new Date();
                outputArea.innerHTML = `Сейчас ${date.getHours()}:${date.getMinutes()}`;
                break;
            case 'погода':
                outputArea.innerHTML = 'К сожалению, я не могу проверить погоду. Но вы можете поискать в интернете!';
                break;
            default:
                outputArea.innerHTML = 'Я не понимаю эту команду. Попробуйте ещё раз.';
        }
    };

    // Обработчик ошибки
    recognition.onerror = function(event) {
        outputArea.innerHTML = 'Произошла ошибка при распознавании речи.';
    };
}
