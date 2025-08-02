const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');



app.set('view engine', 'ejs');
app.set(express.json());
app.set(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));



app.get('/', (req, res) => {
    fs.readdir(`./files`, function(err , files){
       res.render('index', { files: files });
    })
    res.render('Home');
});     


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
}); 