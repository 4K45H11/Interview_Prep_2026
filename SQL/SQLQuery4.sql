	--RETRIVE ALL DATA FROM CUSTOMERS
	SELECT * 
	FROM customers 

	--ALL ORDER DATA
	SELECT * 
	FROM orders

	SELECT first_name,score, country
	FROM customers

	SELECT * 
	FROM customers
	WHERE score != 0

	SELECT first_name, country
	FROM customers
	WHERE country = 'Germany'

	SELECT *
	FROM customers
	ORDER BY 
	country ASC,
	score DESC

	SELECT country, 
	SUM(score) AS Total_Score
	FROM customers
	GROUP BY country

	SELECT country,
	COUNT(id) AS Total_Customers,
	SUM(score) AS Total_Scores
	FROM customers
	WHERE score> 400
	GROUP BY country
	HAVING SUM(score)>800

	SELECT country,
	AVG(score) AS Avg_Score
	FROM customers
	WHERE score != 0
	GROUP BY country
	HAVING AVG(score)> 430

	SELECT DISTINCT
	country
	FROM customers

	SELECT TOP 3 *
	FROM customers
	ORDER BY score DESC

	SELECT TOP 2 *
	FROM customers
	ORDER BY score

	SELECT TOP 2 *
	FROM orders
	ORDER BY order_date DESC

	--STATIC VALUE USAGE
	SELECT 
	id,
	first_name,
	'New Customer' AS customer_type
	FROM customers;


	