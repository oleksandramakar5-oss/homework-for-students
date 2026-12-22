/*
Отримання та відображення завдання з API:
Редагувати App компонент, 
який виконує запит до API https://jsonplaceholder.typicode.com/todos/1
і відображає дані завдання.

Вимоги:
- Використати useEffect для виконання запиту при першому рендері компонента.
- Створити три стани за допомогою useState:
    - task — для збереження отриманого завдання;
    - error — для обробки помилок при запиті;
    - loading — для індикації завантаження даних.
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - інформацію про завдання, коли task успішно отриманий.
- Використати fetch для запиту до API.
*/

import React from 'react'
import './App.css'

function App() {

  const [task, setTask] = React.useState(null);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  // Запит виконується один раз — при першому рендері (порожній масив залежностей)
  React.useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        // fetch не кидає помилку на 4xx/5xx, тому перевіряємо response.ok вручну
        if (!response.ok) {
          throw new Error(`Помилка запиту: ${response.status}`);
        }
        const data = await response.json();
        setTask(data);
      } catch (err) {
        setError(err.message);
      } finally {
        // Індикатор завантаження вимикається і при успіху, і при помилці
        setLoading(false);
      }
    };

    fetchTask();
  }, []);

  return (<div className='container'>
    <h1>React Homework</h1>
    {loading && <p>Завантаження...</p>}
    {error && <p>Помилка: {error}</p>}
    {task && (
      <div>
        <p>ID: {task.id}</p>
        <p>Назва: {task.title}</p>
        <p>Виконано: {task.completed ? 'Так' : 'Ні'}</p>
      </div>
    )}
  </div>)
}

export default App;

