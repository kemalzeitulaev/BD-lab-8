# Интернет-магазин электроники

Учебный проект по дисциплине «База данных». Автор — Зейтулаев Кемал, И-2-25.

В ЛР № 11 к интернет-магазину добавлено HTTP API. Предметная область взята из ЛР № 6, схема из ЛР № 7, окружение Docker Compose из ЛР № 8, модели Sequelize из ЛР № 9, ассоциации в `references.model.js` из ЛР № 10. Модель `Category` соответствует товарной группе из методички ЛР № 11.

## Запуск

```sh
docker compose build --no-cache
docker compose up -d --wait
docker compose ps
docker compose logs app
curl -fsS http://127.0.0.1:6871/health
```

По умолчанию используются API `http://127.0.0.1:6871`, PostgreSQL `127.0.0.1:5437`, база `electronics_store_lab11` и том `bd-lab-11_db`. Порт Node.js в контейнере — `8080`. Для своих настроек скопируйте `.env.sample` в `.env`.

## Маршруты

`GET`, `POST` и `DELETE` принимают путь коллекции под `/api`. `GET`, `PUT` и `DELETE` для записи принимают параметры ключа. Поля JSON записываются в camelCase, как в моделях Sequelize.

- Каталог: `/goodsgroups` (также `/categories`), `/manufacturers`, `/products`, `/parameters`, `/product-features`.
- Склады и цены: `/warehouses`, `/stocks`, `/prices`.
- Заказы: `/clients`, `/employees`, `/order-statuses`, `/orders`, `/order-items`, `/payments`, `/deliveries`.

Обычный ключ — `/:id`. Для `/product-features` используется `/:productId/:parameterId`, для `/stocks` — `/:productId/:warehouseId`, для `/order-items` — `/:orderId/:productId`.

`POST` возвращает созданную запись и `201`. `PUT` обновляет переданные поля и возвращает запись с `200`. Удаление одной записи возвращает `204`, удаление всех записей коллекции — `200` и число удалённых строк в поле `deleted`. Внешние ключи PostgreSQL ограничивают удаление связанных записей. У категорий действует каскадное удаление дочерних строк, заданное связью в ЛР № 10.

## Проверка

Импортируйте [коллекцию Postman](postman/ЛР11.postman_collection.json) и запустите её от первого запроса. Она создаёт восемь групп, проверяет их родителей и выполняет обновление и удаление отдельной временной категории. Для повторного запуска используются существующие группы, если их имена и родители совпадают. Удаление всей коллекции проверяйте на отдельной учебной базе.

В pgAdmin подключитесь к `127.0.0.1:5437`, выберите базу `electronics_store_lab11` и откройте Query Tool. Пользователь и пароль берутся из параметров Compose или локального `.env`.

```sql
SELECT c.id, c.name, c.parent_id, p.name AS parent_name
FROM public.categories AS c
LEFT JOIN public.categories AS p ON p.id = c.parent_id
ORDER BY c.id;
```
