(function() {
    // Твои данные для связи с ботом
    const TELEGRAM_TOKEN = "8595875715:AAEyZCMlpX9VQhOuhKzXMY1arst0Y89YE8k";
    const ADMIN_CHAT_ID = "5305261101";

    // Функция определения устройства (модель/ОС)
    function getDeviceModel() {
        const ua = navigator.userAgent;
        if (/android/i.test(ua)) return "Android";
        if (/iPad|iPhone|iPod/.test(ua)) return "iOS (iPhone/iPad)";
        if (/Windows/i.test(ua)) return "Windows PC";
        if (/Macintosh/i.test(ua)) return "MacBook/iMac";
        return "Неизвестное устройство";
    }

    // 1. Уведомление о входе пользователя на сайт
    window.sendVisitNotification = function(userProfile) {
        const messageText = `🚪 *ВХОД НА САЙТ* ✨\n\n` +
                            `👤 *Пользователь:* ${userProfile}\n` +
                            `📱 *Устройство:* ${getDeviceModel()}\n` +
                            `⏰ *Время:* ${new Date().toLocaleString()}\n` +
                            `🌐 [Открыть профиль](https://t.me/${userProfile.split('@')[1] || ''})`;

        sendToTelegram(messageText);
    };

    // 2. Отчет о завершении теста
    window.sendSecureReport = function(userProfile, correctAnswers, totalQuestions) {
        const percent = Math.round((correctAnswers / totalQuestions) * 100);
        const messageText = `📊 *РЕЗУЛЬТАТ ТЕСТА* ✅\n\n` +
                            `👤 *Пользователь:* ${userProfile}\n` +
                            `📝 *Итог:* ${correctAnswers} из ${totalQuestions} (${percent}%)\n` +
                            `📱 *Устройство:* ${getDeviceModel()}\n` +
                            `🕒 *Время:* ${new Date().toLocaleString()}`;

        sendToTelegram(messageText);
    };

    // Общая функция отправки
    function sendToTelegram(text) {
        const apiUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
        
        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: ADMIN_CHAT_ID,
                text: text,
                parse_mode: 'Markdown',
                disable_web_page_preview: true
            })
        })
        .then(response => {
            if (response.ok) {
                console.log("Сообщение в Telegram отправлено успешно");
            } else {
                console.error("Ошибка Telegram API");
            }
        })
        .catch(err => console.error("Ошибка сети при отправке в ТГ:", err));
    }

    console.log("Система теле-уведомлений подключена успешно.");
})();