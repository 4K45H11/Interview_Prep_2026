CREATE TABLE persons(
id INT NOT NULL,
person_name VARCHAR(50) NOT NULL,
birth_date DATE,
phone VARCHAR(15) NOT NULL
CONSTRAINT pk_persons PRIMARY KEY (id)
);

SELECT * FROM persons;

ALTER TABLE persons
ADD email VARCHAR(50) NOT NULL;

ALTER TABLE persons
DROP COLUMN phone

DROP TABLE persons

INSERT INTO customers(id, first_name, country, score)
VALUES
	(6, 'Anna', 'USA', NULL),
	(7, 'Sam',NULL, 100);

SELECT * FROM customers;
SELECT * FROM persons;


INSERT INTO persons(id, person_name,birth_date, phone)
SELECT id,
first_name,
NULL,
'unknown'
FROM customers

UPDATE customers
SET score = 0
WHERE id = 6;

SELECT * FROM customers

