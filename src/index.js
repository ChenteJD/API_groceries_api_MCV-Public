import app from "./app.js"
app.listen(app.get('port'), () => {
    console.log("El server ya esta jalando papi, en el puerto", app.get("port"));
});
