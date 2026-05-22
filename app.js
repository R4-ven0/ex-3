const express = require("express");
const app = express();
const porta = 3000;

//diretório de arquivos estáticos do projeto - css js imagens
app.use(express.static("./app/public"));

//configuração do EJS
app.set("view engine", "ejs");
//indicar a pasta das visualizações - html -> .ejs
app.set("views", "./app/views");

//Antes da requisição de rotas configuramos o envio de dados via POST
// habilita o mecanismo de analise de requisição para payload no formato JSON
app.use(express.json());
// habilita o mecanismo de analise de requisição para payload proveniente de form HTML em qualquer formato
app.use(express.urlencoded({extended:true}));


//requisição de arquivos de rotas
const rotas = require("./app/routes/router"); // área pública

//utilizar as rotas obtidas
app.use("/", rotas); // / indica a raiz do site -> carrega as rotas públicas

//iniciar o servidor
app.listen(porta, ()=>{
    console.log(`Servidor on-line\nhttp://localhost:${porta}`);
})
