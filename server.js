const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

// Раздаём статические файлы из текущей директории
app.use(express.static(__dirname));

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Запуск сервера на всех интерфейсах
app.listen(PORT, '0.0.0.0', () => {
    console.log('🚜 ================================== 🚜');
    console.log('   Снегоуборочный Трактор - Игра');
    console.log('🚜 ================================== 🚜');
    console.log('');
    console.log(`✅ Сервер запущен на порту ${PORT}`);
    console.log(`🎮 Локально: http://localhost:${PORT}`);
    console.log(`🌐 По сети:  http://192.168.1.82:${PORT}`);
    console.log('');
    console.log('Для остановки нажми Ctrl+C');
});
