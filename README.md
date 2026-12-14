# Интернет-магазин электроники

Учебный проект по дисциплине «База данных». Автор — Зейтулаев Кемал, И-2-25.

В ЛР № 11 к интернет-магазину добавлено HTTP API. Предметная область взята из ЛР № 6, схема из ЛР № 7, окружение Docker Compose из ЛР № 8, модели Sequelize из ЛР № 9, ассоциации в `references.model.js` из ЛР № 10. Модель `Category` соответствует товарной группе из методички ЛР № 11.

В ЛР № 12 добавлены восемь маршрутов с прямыми запросами к PostgreSQL. `define.underscored` сохраняет имена столбцов в snake_case. `sequelize.query` получает значения через именованные `replacements`, а `model` и `mapToModel: true` сопоставляют поля результата с моделью Sequelize.

## Запуск

```sh
docker compose up -d --build --wait
docker compose ps
docker compose logs app
curl -fsS http://127.0.0.1:6872/health
```

По умолчанию используются API `http://127.0.0.1:6872`, PostgreSQL `127.0.0.1:5438`, база `electronics_store_lab12` и том `bd-lab-12_db`. Порт Node.js в контейнере — `8080`. Для своих настроек скопируйте `.env.sample` в `.env`.

## Маршруты

`GET`, `POST` и `DELETE` принимают путь коллекции под `/api`. `GET`, `PUT` и `DELETE` для записи принимают параметры ключа. Поля JSON записываются в camelCase, как в моделях Sequelize.

- Каталог: `/goodsgroups` (также `/categories`), `/manufacturers`, `/products`, `/parameters`, `/product-features`.
- Склады и цены: `/warehouses`, `/stocks`, `/prices`.
- Заказы: `/clients`, `/employees`, `/order-statuses`, `/orders`, `/order-items`, `/payments`, `/deliveries`.

Обычный ключ — `/:id`. Для `/product-features` используется `/:productId/:parameterId`, для `/stocks` — `/:productId/:warehouseId`, для `/order-items` — `/:orderId/:productId`.

`POST` возвращает созданную запись и `201`. `PUT` обновляет переданные поля и возвращает запись с `200`. Удаление одной записи возвращает `204`, удаление всех записей коллекции — `200` и число удалённых строк в поле `deleted`. Внешние ключи PostgreSQL ограничивают удаление связанных записей. У категорий действует каскадное удаление дочерних строк, заданное связью в ЛР № 10.

## Запросы ЛР № 12

Все пути перечислены с общим префиксом `/api`. Метод — `GET`.

- `/goods/:id/goodsgroupname` — имя категории в поле `name`.
- `/goods/:id/goodsgroup` — полная запись категории.
- `/goods/:id/manufacturer` — производитель товара.
- `/goods/:id/stocks?minAvailable=2` — склады, где разность остатка и резерва не меньше указанного целого числа. Порог по умолчанию равен 1.
- `/goods/:id/price?date=2026-12-31` — последняя действующая на указанную дату цена. Формат даты — `YYYY-MM-DD`. Обе границы периода включены.
- `/goodsgroups/:id/goods` — активные товары категории. Доступен и путь `/categories/:id/goods`.
- `/orders/:id/items` — позиции указанного заказа.
- `/clients/:id/orders?statusId=1` — заказы клиента с заданным статусом.

Запросы к одной записи возвращают `404` при её отсутствии. Запросы к спискам возвращают пустой массив, если совпадений нет. Некорректные параметры дают `400`. Поля моделей в JSON используют camelCase.

## Проверка

Импортируйте [коллекцию Postman для ЛР № 12](postman/ЛР12.postman_collection.json) и запустите её целиком. В первом разделе коллекция создаёт данные через CRUD API. Во втором проверяет ответы восьми новых маршрутов. При каждом прогоне создаётся новый набор учебных записей с уникальным суффиксом.

В pgAdmin подключитесь к `127.0.0.1:5438`, выберите базу `electronics_store_lab12` и откройте Query Tool. Пользователь и пароль берутся из параметров Compose или локального `.env`.

```sql
SELECT p.id AS product_id, p.name AS product_name, p.category_id,
       c.name AS category_name, c.parent_id
FROM public.products AS p
JOIN public.categories AS c ON c.id = p.category_id
ORDER BY p.id;
```
