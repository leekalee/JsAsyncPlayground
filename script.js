const display = document.querySelector("#display");
const logContainer = document.querySelector("#consoleLogs");

function customLog(message) {
    console.log(message);
    logContainer.innerHTML += `>${message}</br>`;
    logContainer.scrollTop = logContainer.scrollHeight; 
}

function runEventLoopDemo() {
    logContainer.innerHTML =  "> Консоль браузера:<br>";
    customLog("Начало синхронного кода");

    setTimeout(() => {
        customLog("Макрозадача: setTimeout (0мс)");
    }, 0);

    Promise.resolve().then(() => {
        customLog("Микрозадача: Promise.then");
    });

    customLog("Конец синхронного кода");
    display.textContent = "Смотри порядок в консоли!";
}

function runDeadlock(){
    display.textContent = 'Браузер завис...';
    customLog("Начало тяжелого кода");

    const start = Date.now();
    while (Date.now() - start < 3000) {
    }

    customLog("Цикл завершен, Теперь интерфейс ожил");
    display.textContent = 'ожил!';
}

function checkLuck(){
    return new Promise((resolve, reject) => {
        display.textContent = 'Проверяю удачу...';
        setTimeout(() => {
            const isHappy = Math.random() > 0.5;
            customLog(`Результат проверки: ${isHappy}`);
            isHappy ? resolve('Успех!'): reject('Ошибка...')
        }, 1500);
    })
}

function runPromiseRace(){
    checkLuck()
    .then(res => {
        display.textContent = res;
        customLog(res);
    })
    .catch(err => {
        display.textContent = err;
        customLog(err);
    })
    .finally(() => {
        customLog('Проверка завершена');
    });
}

const fakeFetch = (id,time) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`Ответ от сервера ${id} (время: ${time}мс)`);
            resolve(`Результаты ${id}`)
        }, time);
    });
}

async function runParallelTasks(){
    display.textContent = 'Загружаем сразу 3 файла...'
    customLog('Запуск параллельных задач...')
    
    const startTime = Date.now();
    
    try{
        const result = await Promise.all([
            fakeFetch('User', 2000),
            fakeFetch('Posts', 1000),
            fakeFetch('Settings', 1500)
        ]);

        const duration = (Date.now() - startTime) / 1000;
        display.textContent = `Все данные загружены за ${duration} секунд!`;

    } catch (error) {
        customLog(`Ошибка: ${error}`);
    }
}