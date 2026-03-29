create table Inventory
(
Id int identity(1,1) primary key,
PrductId int,
ProductName varchar(100),
StockAvailabe int,
ReorderStock int
);

select * from Inventory;