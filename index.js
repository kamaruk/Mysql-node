const express = require('express');
const mysql = require('mysql');


//Настройка подключения к MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'nodedmysql'
});


//Установка соединения с БД
db.connect((err) =>{
    if (err) {
        throw err;
    }
    console.log('MySQL connected');
});

const app = express();

//Создание Express приложения и эндпоинтов
//GET /createdb - Создание базы данных
app.get('/crearedb', (req,res) =>{
    let sql = 'Create database nodemysql';
    db.query(sql, (err) => {
      if (err) {
        throw err;  
    }
    res.send('Database created');
    });
});

//GET /createemployee - Создание таблицы
app.get('/createemployee', (req, res)=>{
    let sql ='CREATE TABLE employee(id int AUTO_INCREMENT, name VARCHAR(255), designation VARCHAR(255), PRIMARY KEY(id))'
    db.query(sql, err => {
        if (err) {
            throw err;
        }
        res.send('Employee table created')
    });
});

//GET /employee1 - Добавление сотрудника
app.get('/employee1', (req, res)=>{
    let post = {name: 'Kay Loq', designation: 'Chief'}
    let sql ='INSERT INTO employee SET ?'
    let query = db.query(sql, post, err => {
        if (err) {
            throw err;
        }
        res.send('Employee added')
    });
});

//GET /getemployee - Получение всех сотрудников
app.get('/getemployee', (req, res)=>{
    
    let sql ='SELECT * FROM employee'
    let query = db.query(sql, results => {
        if (err) {
            throw err;
        }
        console.log(results)
        res.send('Employee detaiks fetched')
    });
});

//GET /updateemployee/:id - Обновление сотрудника
app.get('/updateemployee/:id', (req, res)=>{
    let newName = 'Updated name'
    let sql = `UPDATE employee SET name = '${newName}' WHERE id = ${req.params.id}`;
    let query = db.query(sql, err => {
        if (err) {
            throw err;
        }
        res.send('Employee updated')
    });
});

//GET /deleteemployee/:id - Удаление сотрудника
app.get('/deleteemployee/:id', (req, res)=>{
    let sql = `DELETE FROM employee WHERE id = ${req.params.id}`;
    let query = db.query(sql, err => {
        if (err) {
            throw err;
        }
        res.send('Employee deleted')
    });
});

// Запуск сервера
app.listen('3000', () =>{
    console.log('Server started on port 3000')
})