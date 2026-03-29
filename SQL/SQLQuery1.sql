SELECT * FROM customers;

UPDATE customers
SET score = 0,
	country = 'UK'
WHERE id = 10;

INSERT INTO customers(id, first_name, country,score)
VALUES(10, 'Sahra', NULL, NULL)

UPDATE customers
SET score = 0
WHERE score IS NULL

DELETE FROM customers
WHERE id > 5;

SELECT * 
FROM customers
WHERE id > 5;

DELETE FROM persons;

TRUNCATE TABLE persons;

SELECT * 
FROM customers
WHERE score <= 500


SELECT * 
FROM customers
WHERE country = 'USA' OR score>500

SELECT *
FROM customers
WHERE NOT score < 500

SELECT *
FROM customers
WHERE score BETWEEN 100 AND 500;

SELECT *
FROM customers
WHERE country IN ('USA', 'Germany');

SELECT * 
FROM customers
WHERE first_name LIKE '__r%';

SELECT * 
FROM customers

SELECT * 
FROM orders

SELECT 
c.id, c.first_name, o.order_id, o.sales
FROM customers AS c
INNER JOIN orders AS o
ON id = customer_id

SELECT *
FROM orders O
LEFT JOIN customers C
ON O.customer_id = C.id;

SELECT *
FROM customers C
LEFT JOIN orders O
ON C.id = O.customer_id
WHERE O.customer_id IS NOT NULL;

